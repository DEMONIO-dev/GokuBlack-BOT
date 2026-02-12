import fetch from 'node-fetch'
import axios from 'axios'

const handler = async (m, { conn, text, args, usedPrefix, command }) => {
    let name = await conn.getName(m.sender)

    // التحقق من الرابط
    if (!text) return m.reply(`🥊 *يا ${name}، يرجى إدخال رابط تويتر (X) الصالح!* \n\n*مثال:*\n${usedPrefix + command} https://twitter.com/username/status/xxxx`)

    // رسالة انتظار تفاعلية مع تعديل الحالة
    const { key } = await conn.sendMessage(m.chat, { text: '⏳ *جاري فحص رابط تويتر...*' }, { quoted: m })
    await m.react('⏳')

    try {
        await delay(1000)
        await conn.sendMessage(m.chat, { text: '🚀 *جاري استخراج الفيديو...*', edit: key })
        
        const apiUrl = `${apis}/download/twitterv2?url=${encodeURIComponent(text)}`
        const response = await fetch(apiUrl)
        const jsonData = await response.json()

        if (!jsonData.status || !jsonData.data) throw new Error('فشل جلب البيانات')

        const tweetTitle = jsonData.data.description || 'فيديو من تويتر'
        const tweetVideoUrl = jsonData.data.media[0].videos[0].url
        
        // تقصير الرابط بشكل جمالي
        const shortUrl = await (await fetch(`https://tinyurl.com/api-create.php?url=${text}`)).text()
        
        // تنظيف العنوان من روابط تويتر الداخلية
        const cleanTitle = tweetTitle.replace(/https?:\/\/t\.co\/\w+/i, '').trim()

        let caption = `🥊 *GOKU BLACK - X DOWNLOADER* 🥊\n`
        caption += `━━━━━━━━━━━━━━━━━━━━━━\n`
        caption += `📝 *الوصف:* ${cleanTitle}\n`
        caption += `🔗 *الرابط:* ${shortUrl}\n`
        caption += `━━━━━━━━━━━━━━━━━━━━━━\n`
        caption += `✅ *بواسطة GOKU BLACK BOT MD*`

        // إرسال الفيديو
        await conn.sendFile(m.chat, tweetVideoUrl, 'twitter.mp4', caption, m)
        
        // تحديث رسالة الانتظار عند النجاح
        await conn.sendMessage(m.chat, { text: '✅ *تم التحميل بنجاح!*', edit: key })
        await m.react('✅')

    } catch (e) {
        console.log(e)
        await conn.sendMessage(m.chat, { 
            text: `❌ *عذراً يا ${name}، فشل تحميل الفيديو. تأكد أن الحساب عام وليس خاصاً.*`, 
            edit: key 
        })
        await m.react('❌')
    }
}

handler.help = ['twitter']
handler.tags = ['downloader']
handler.command = /^((dl)?tw(it(ter(dl|x)?)?)?|x|تويتر|تغريدة)$/i
handler.register = true
handler.limit = 3

export default handler

const delay = (time) => new Promise((res) => setTimeout(res, time))
