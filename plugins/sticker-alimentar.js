import { sticker } from '../lib/sticker.js'
import fetch from 'node-fetch'

let handler = async (m, { conn }) => {
    try {
        // تحديد الشخص المستهدف (سواء بالمنشن أو الرد على رسالته)
        if (m.quoted?.sender) m.mentionedJid.push(m.quoted.sender)
        if (!m.mentionedJid.length) m.mentionedJid.push(m.sender)

        // جلب صورة الإطعام من API
        let res = await fetch('https://nekos.life/api/v2/img/feed')
        let json = await res.json()
        let { url } = json

        // إعداد النص الذي سيظهر داخل حقوق الملصق (Exif)
        let user1 = m.sender.split('@')[0]
        let targets = m.mentionedJid.map((user) => (user === m.sender ? 'نفسه' : user.split('@')[0])).join(' و ')
        
        let stiker = await sticker(
            null,
            url,
            `GOKU BLACK BOT MD`, // اسم البوت في حقوق الملصق
            `${user1} يطعم ${targets} 🍲` // الوصف بالعربية
        )

        // إرسال الملصق مع واجهة حقوق احترافية
        if (stiker) {
            await conn.sendFile(m.chat, stiker, 'feed.webp', '', m, false, {
                contextInfo: {
                    externalAdReply: {
                        showAdAttribution: false,
                        title: 'GOKU BLACK BOT MD',
                        body: `بواسطة: DEMONIO-dev`,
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
handler.command = /^(إطعام|اطعام|يطعم|feed|food)$/i
handler.group = true // يفضل استخدامه في المجموعات للتفاعل

export default handler
