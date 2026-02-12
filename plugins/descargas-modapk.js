import { download, search } from 'aptoide-scraper'
import axios from 'axios'
import fetch from 'node-fetch'

const handler = async (m, { conn, usedPrefix, command, text }) => {
    let name = await conn.getName(m.sender)
    
    if (!text) throw `🥊 *يا ${name}، يرجى كتابة اسم التطبيق الذي تبحث عنه!*`

    await m.react('⏳')

    try {
        // المحاولة الأولى: API Dorratz
        const res = await fetch(`https://api.dorratz.com/v2/apk-dl?text=${text}`)
        const data = await res.json()
        
        let response = `🥊 *GOKU BLACK APK DL* 🥊\n`
        response += `┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈\n`
        response += `┃✨ *الاسم:* ${data.name}\n`
        response += `┃📦 *الحزمة:* ${data.package}\n`
        response += `┃🕒 *التحديث:* ${data.lastUpdate}\n`
        response += `┃💪 *الحجم:* ${data.size}\n`
        response += `┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈\n`
        response += `┃ 🚀 *جاري إرسال التطبيق...*`

        await conn.sendFile(m.chat, data.icon, 'apk.jpg', response, m)

        const apkSize = data.size.toLowerCase()
        if (apkSize.includes('gb') || (apkSize.includes('mb') && parseFloat(apkSize) > 900)) {
            return m.reply(`⚠️ *عذراً يا ${name}، الملف كبير جداً للإرسال عبر واتساب.*`)
        }

        await conn.sendMessage(m.chat, { 
            document: { url: data.dllink }, 
            mimetype: 'application/vnd.android.package-archive', 
            fileName: `${data.name}.apk`, 
            caption: null 
        }, { quoted: m })
        await m.react('✅')

    } catch {
        try {
            // المحاولة الثانية: Aptoide Scraper
            const searchA = await search(text)
            const data5 = await download(searchA[0].id)
            
            let response = `🥊 *GOKU BLACK APK DL* 🥊\n`
            response += `┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈\n`
            response += `┃✨ *الاسم:* ${data5.name}\n`
            response += `┃📦 *الحزمة:* ${data5.package}\n`
            response += `┃🕒 *التحديث:* ${data5.lastup}\n`
            response += `┃💪 *الحجم:* ${data5.size}\n`
            response += `┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈\n`
            response += `┃ ✅ *بواسطة GOKU BLACK*`

            await conn.sendMessage(m.chat, { image: { url: data5.icon }, caption: response }, { quoted: m })

            if (data5.size.includes('GB') || parseFloat(data5.size) > 900) {
                return m.reply(`⚠️ *الملف كبير جداً يا ${name}.*`)
            }

            await conn.sendMessage(m.chat, { 
                document: { url: data5.dllink }, 
                mimetype: 'application/vnd.android.package-archive', 
                fileName: data5.name + '.apk', 
                caption: null 
            }, { quoted: m })
            await m.react('✅')

        } catch (e) {
            console.log(e)
            m.reply(`❌ *فشل العثور على التطبيق يا ${name}. حاول كتابة الاسم بدقة.*`)
            await m.react('❌')
        }
    }
}

handler.help = ['apk']
handler.tags = ['downloader']
handler.command = /^(apk|apkmod|aptoide|تطبيق|تحميل_apk)$/i
handler.register = true
handler.limit = 2

export default handler
