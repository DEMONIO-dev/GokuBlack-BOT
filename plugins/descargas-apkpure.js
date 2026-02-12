import axios from 'axios'
import cheerio from 'cheerio'

const apkpureApi = 'https://apkpure.com/api/v2/search?q='
const apkpureDownloadApi = 'https://apkpure.com/api/v2/download?id='

let handler = async (m, { conn, usedPrefix, command, text }) => {
    // جلب اسم المستخدم الحالي
    let name = await conn.getName(m.sender)
    
    if (!text) throw `🥊 *يا ${name}، أدخل اسم التطبيق الذي تريد تحميله!*`

    // إشعار بالبحث
    m.react('📥')

    try {
        const searchResults = await searchApk(text)
        if (!searchResults || searchResults.length === 0) throw '❌ لم يتم العثور على التطبيق.'
        
        const apkData = await downloadApk(searchResults[0].id)
        
        let response = `🥊 *GOKU BLACK APK DOWNLOADER* 🥊\n`
        response += `┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈\n`
        response += `┃✨ *الاسم:* ${apkData.name}\n`
        response += `┃📦 *الحزمة:* ${apkData.package}\n`
        response += `┃🕒 *التحديث:* ${apkData.lastup}\n`
        response += `┃💪 *الحجم:* ${apkData.size}\n`
        response += `┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈\n`
        response += `┃ 🚀 *جارٍ إرسال الملف...*`

        // إرسال صورة التطبيق ومعلوماته
        await conn.sendMessage(m.chat, { image: { url: apkData.icon }, caption: response }, { quoted: m })

        // التحقق من الحجم (إذا كان أكبر من 999 ميجا أو بالجيجا)
        if (apkData.size.includes('GB') || (apkData.size.includes('MB') && parseFloat(apkData.size) > 999)) {
            return m.reply(`⚠️ *عذراً يا ${name}، التطبيق حجمه كبير جداً ولا يمكن إرساله عبر واتساب.*`)
        }

        // إرسال ملف الـ APK
        await conn.sendMessage(
            m.chat,
            { 
                document: { url: apkData.dllink }, 
                mimetype: 'application/vnd.android.package-archive', 
                fileName: `${apkData.name}.apk`, 
                caption: `✅ *تم التحميل بنجاح*`
            },
            { quoted: m }
        )

    } catch (e) {
        console.log(e)
        m.reply(`❌ *حدث خطأ أثناء تحميل التطبيق يا ${name}. حاول مجدداً.*`)
    }
}

handler.help = ['apk']
handler.tags = ['dl']
handler.command = /^(apk|apkdl|تطبيق|تحميل_تطبيق)$/i
handler.limit = 2

export default handler

// دوال المساعدة للبحث والتحميل
async function searchApk(text) {
    const response = await axios.get(`${apkpureApi}${encodeURIComponent(text)}`)
    return response.data.results
}

async function downloadApk(id) {
    const response = await axios.get(`${apkpureDownloadApi}${id}`)
    return response.data
}
