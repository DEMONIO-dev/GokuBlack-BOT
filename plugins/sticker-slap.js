import { sticker } from '../lib/sticker.js'
import fetch from 'node-fetch'

let handler = async (m, { conn, usedPrefix, command }) => {
    try {
        // تحديد الشخص المستهدف (عن طريق المنشن أو الرد)
        if (m.quoted?.sender) m.mentionedJid.push(m.quoted.sender)
        if (!m.mentionedJid.length) m.mentionedJid.push(m.sender)

        // إعداد النصوص داخل الحقوق (Exif)
        let user1 = m.sender.split('@')[0]
        let targets = m.mentionedJid.map((user) => (user === m.sender ? 'نفسه (لماذا تصفع نفسك؟ 🤨)' : user.split('@')[0])).join(' و ')
        
        // اختيار صورة عشوائية من القائمة بالأسفل
        let randomSlap = s[Math.floor(Math.random() * s.length)]
        
        let stiker = await sticker(
            null,
            randomSlap,
            'GOKU BLACK BOT MD',
            `${user1} يصفع ${targets} 👋`
        )

        // إرسال الملصق مع واجهة حقوق المطور
        if (stiker) {
            await conn.sendFile(m.chat, stiker, 'slap.webp', '', m, false, {
                contextInfo: {
                    externalAdReply: {
                        showAdAttribution: false,
                        title: 'GOKU BLACK BOT MD',
                        body: 'بواسطة: DEMONIO-dev | أمر العنف المرح 🥊',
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
handler.help = ['slap']
handler.tags = ['fun']
handler.command = /^صفعة|صفعه|كف|slap|bofetada|golpear/i
handler.group = true 

export default handler

// قائمة روابط الصور (GIFs) المتحركة للصفعات
const s = [
    'https://media.tenor.com/XiYuU9h44-AAAAAC/anime-slap-mad.gif',
    'https://img.photobucket.com/albums/v639/aoie_emesai/100handslap.gif',
    'https://gifdb.com/images/high/yuruyuri-akari-kyoko-anime-slap-fcacgc0edqhci6eh.gif',
    'https://gifdb.com/images/file/anime-sibling-slap-ptjipasdw3i3hsb0.gif',
    'https://c.tenor.com/Lc7C5mLIVIQAAAAC/tenor.gif',
    'https://i.pinimg.com/originals/71/a5/1c/71a51cd5b7a3e372522b5011bdf40102.gif'
]
