import fetch from 'node-fetch'
import axios from 'axios'

const handler = async (m, { conn, text, args, usedPrefix, command }) => {
    let name = await conn.getName(m.sender)

    if (!text) return m.reply(`🥊 *يا ${name}، يرجى إدخال رابط Threads الصالح!*\n\n*مثال:*\n${usedPrefix + command} https://www.threads.net/@user/post/xxxx`)

    // إرسال رسالة انتظار تفاعلية
    const { key } = await conn.sendMessage(m.chat, { text: '⏳ *جاري فحص الرابط...*' }, { quoted: m })
    await m.react('⏳')

    try {
        await delay(1000)
        await conn.sendMessage(m.chat, { text: '🚀 *جاري استخراج الوسائط...*', edit: key })
        
        const apiUrl = `${apis}/download/threads?url=${encodeURIComponent(text)}`
        const response = await fetch(apiUrl)
        const jsonData = await response.json()

        if (!jsonData.status || !jsonData.data) throw new Error('فشل جلب البيانات')

        const threadTitle = jsonData.data.description || 'بدون عنوان'
        const threadMedia = jsonData.data.media[0].url
        
        // تقصير الرابط بشكل جمالي
        const shortUrl = await (await fetch(`https://tinyurl.com/api-create.php?url=${text}`)).text()

        let caption = `🥊 *GOKU BLACK - THREADS DL* 🥊\n`
        caption += `━━━━━━━━━━━━━━━━━━━━━━\n`
        caption += `📝 *الوصف:* ${threadTitle}\n`
        caption += `🔗 *الرابط:* ${shortUrl}\n`
        caption += `━━━━━━━━━━━━━━━━━━━━━━\n`
        caption += `✅ *تم التحميل بواسطة GOKU BLACK*`

        // إرسال الملف (فيديو أو صورة)
        await conn.sendFile(m.chat, threadMedia, 'threads.mp4', caption, m)
        
        // تحديث رسالة الانتظار للنجاح
        await conn.sendMessage(m.chat, { text: '✅ *تم التحميل بنجاح!*', edit: key })
        await m.react('✅')

    } catch (e) {
        console.log(e)
        await conn.sendMessage(m.chat, { 
            text: `❌ *عذراً يا ${name}، فشل تحميل المحتوى من Threads. تأكد أن الحساب عام وليس خاصاً.*`, 
            edit: key 
        })
        await m.react('❌')
    }
}

handler.help = ['threads']
handler.tags = ['downloader']
handler.command = /^(thread|threads|ثريد|ثريدز)$/i
handler.register = true
handler.limit = 3

export default handler

const delay = (time) => new Promise((res) => setTimeout(res, time))
