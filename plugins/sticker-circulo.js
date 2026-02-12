import uploadImage from '../lib/uploadImage.js'
import { sticker } from '../lib/sticker.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
    // إعدادات الحقوق
    let packname = 'GOKU BLACK BOT MD'
    let author = 'DEMONIO-dev'

    try {
        let q = m.quoted ? m.quoted : m
        let mime = (q.msg || q).mimetype || ''
        
        // التحقق مما إذا كان الملف المرفق صورة
        if (!/image/.test(mime)) throw `*⚠️ يرجى الرد على صورة أو إرسال صورة مع الأمر:*\n*${usedPrefix + command}*`

        let img = await q.download()
        let url = await uploadImage(img)
        
        // استخدام API لتحويل الصورة لدائرة
        let scircle = global.API('dzx', '/api/canvas/circle', { url })
        let stiker = await sticker(null, scircle, packname, author)

        // إرسال الملصق مع واجهة حقوقك
        if (stiker) {
            await conn.sendFile(m.chat, stiker, 'sticker.webp', '', m, false, {
                contextInfo: {
                    externalAdReply: {
                        showAdAttribution: false,
                        title: 'GOKU BLACK BOT MD',
                        body: 'بواسطة: DEMONIO-dev',
                        mediaType: 1,
                        sourceUrl: 'https://github.com/DEMONIO-dev',
                        thumbnailUrl: 'https://telegra.ph/file/aea15921a50814cf331ae.jpg'
                    }
                }
            })
        }
    } catch (e) {
        console.error(e)
        m.reply(`*⚠️ حدث خطأ!*\n\nتأكد من الرد على صورة لتحويلها إلى ملصق دائري باستخدام الأمر:\n*${usedPrefix + command}*`)
    }
}

// الأوامر بالعربية والإنجليزية
handler.command = /^دائرة|دائري|scircle|circle|circular$/i

export default handler
