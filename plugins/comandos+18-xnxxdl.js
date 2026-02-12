import fetch from 'node-fetch'
import cheerio from 'cheerio'
import moment from 'moment-timezone'

const handler = async (m, {conn, args, command, usedPrefix}) => {
    // التحقق من تفعيل وضع البالغين
    if (!global.db.data.chats[m.chat].modohorny && m.isGroup) {
        throw '*⚠️ وضع البالغين معطل في هذه المجموعة.*'
    }

    // التحقق من الوقت (اختياري حسب إعدادات مجموعتك)
    const now = moment.tz('America/Guayaquil') 
    // ملاحظة: يمكنك تغيير التوقيت إلى توقيت بلدك إذا أردت

    // التحقق من وجود الرابط
    if (!args[0]) throw `🥊 *أدخل رابط الفيديو يا DEMONIO*\n\n*مثال:*\n${usedPrefix + command} https://www.xnxx.com/video-xxxx/xxxx`

    try {
        m.reply('*⏳ جارٍ جلب الفيديو... انتظر قليلاً يا بطل*')
        
        let xnxxLink = args[0]
        
        // جلب بيانات الفيديو باستخدام الدالة المطورة بالأسفل
        const res = await xnxxdl(xnxxLink)
        const json = res.result.files

        // إرسال رسالة توضح نجاح العملية
        let caption = `🥊 *GOKU BLACK - XNXX DOWNLOADER* 🥊\n\n`
        caption += `✨ *العنوان:* ${res.result.title}\n`
        caption += `⏱️ *المدة:* ${res.result.duration || 'غير معروف'}\n`
        caption += `🚀 *بواسطة: DEMONIO*`

        // إرسال الفيديو كملف لضمان الجودة
        await conn.sendMessage(m.chat, { 
            document: { url: json.high }, 
            mimetype: 'video/mp4', 
            fileName: `${res.result.title}.mp4`,
            caption: caption
        }, { quoted: m })

        m.react('✅')

    } catch (e) {
        console.log(e)
        m.reply('*❌ حدث خطأ! الرابط قد يكون غير صالح أو الموقع محظور حالياً.*')
    }
}

handler.help = ['xnxxdl']
handler.tags = ['nsfw']
handler.command = /^(xnxxdl|تحميل_بورن)$/i
handler.level = 6 // يحتاج ليفل 6 لاستخدامه
handler.register = true

export default handler

// دالة الجلب والتحليل (Scraper)
async function xnxxdl(URL) {
    return new Promise((resolve, reject) => {
        fetch(`${URL}`, {method: 'get'})
            .then((res) => res.text())
            .then((res) => {
                const $ = cheerio.load(res, {xmlMode: false})
                const title = $('meta[property="og:title"]').attr('content')
                const duration = $('meta[property="og:duration"]').attr('content')
                const videoScript = $('#video-player-bg > script:nth-child(6)').html()
                
                const files = {
                    low: (videoScript.match("html5player.setVideoUrlLow\\('(.*?)'\\);") || [])[1],
                    high: (videoScript.match("html5player.setVideoUrlHigh\\('(.*?)'\\);") || [])[1],
                    HLS: (videoScript.match("html5player.setVideoHLS\\('(.*?)'\\);") || [])[1]
                }
                resolve({status: 200, result: {title, URL, duration, files}})
            })
            .catch((err) => reject({code: 503, status: false, result: err}))
    })
}
