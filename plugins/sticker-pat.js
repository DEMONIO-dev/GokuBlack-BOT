import { sticker } from '../lib/sticker.js'
import fetch from 'node-fetch'

let handler = async (m, { conn }) => {
    try {
        // تحديد المستهدف (عن طريق المنشن أو الرد)
        if (m.quoted?.sender) m.mentionedJid.push(m.quoted.sender)
        if (!m.mentionedJid.length) m.mentionedJid.push(m.sender)

        // جلب الصورة المتحركة من API
        let res = await fetch('https://api.waifu.pics/sfw/pat')
        let json = await res.json()
        let { url } = json

        // إعداد النصوص داخل الحقوق (Exif)
        let user1 = m.sender.split('@')[0]
        let targets = m.mentionedJid.map((user) => (user === m.sender ? 'نفسه 🤍' : user.split('@')[0])).join(' و ')
        
        let stiker = await sticker(
            null, 
            url, 
            'GOKU BLACK BOT MD', 
            `${user1} يربت على رأس ${targets} ✨`
        )

        // إرسال الملصق مع واجهة حقوق المطور
        if (stiker) {
            await conn.sendFile(m.chat, stiker, 'pat.webp', '', m, false, {
                contextInfo: {
                    externalAdReply: {
                        showAdAttribution: false,
                        title: 'GOKU BLACK BOT MD',
                        body: 'بواسطة: DEMONIO-dev | أمر اللطف 🐾',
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
handler.command = /^(تربيت|ربت|تمسِيح|pat|patt)$/i
handler.group = true 

export default handler
