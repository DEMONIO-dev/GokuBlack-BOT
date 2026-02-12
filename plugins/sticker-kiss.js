import { sticker } from '../lib/sticker.js'
import fetch from 'node-fetch'

let handler = async (m, { conn }) => {
    try {
        // تحديد الشخص المستهدف (عن طريق المنشن أو الرد على رسالته)
        if (m.quoted?.sender) m.mentionedJid.push(m.quoted.sender)
        if (!m.mentionedJid.length) m.mentionedJid.push(m.sender)

        // جلب صورة القبلة من API
        let res = await fetch('https://nekos.life/api/kiss')
        let json = await res.json()
        let { url } = json

        // إعداد النصوص داخل الحقوق (Exif)
        let user1 = m.sender.split('@')[0]
        let targets = m.mentionedJid.map((user) => (user === m.sender ? 'نفسه (حب ذاتي!)' : user.split('@')[0])).join(' و ')
        
        let stiker = await sticker(
            null, 
            url, 
            'GOKU BLACK BOT MD', 
            `${user1} يقبل ${targets} 💋`
        )

        // إرسال الملصق مع واجهة حقوق المطور
        if (stiker) {
            await conn.sendFile(m.chat, stiker, 'kiss.webp', '', m, false, {
                contextInfo: {
                    externalAdReply: {
                        showAdAttribution: false,
                        title: 'GOKU BLACK BOT MD',
                        body: 'بواسطة: DEMONIO-dev | أمر التفاعل ✨',
                        mediaType: 1,
                        sourceUrl: 'https://github.com/DEMONIO-dev',
                        thumbnailUrl: 'https://telegra.ph/file/aea15921a50814cf331ae.jpg'
                    }
                }
            })
        }
    } catch (e) {
        console.error(e)
    }
}

// الأوامر بالعربية والإنجليزية
handler.command = /^(قبلة|قبله|بوسه|بوسة|kiss|beso|besar)$/i
handler.group = true // يعمل في المجموعات لزيادة التفاعل

export default handler
