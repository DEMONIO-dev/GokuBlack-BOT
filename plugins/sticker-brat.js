import { sticker } from '../lib/sticker.js'

let handler = async (m, { conn, text, command, usedPrefix }) => {
    // التحقق من وجود نص
    if (!text) throw `*⚠️ يرجى كتابة النص الذي تريد تحويله لملصق Brat*\n\n*مثال:*\n*${usedPrefix + command}* هلا والله`

    // إعدادات الحقوق داخل الملصق (Exif)
    let packname = 'GOKU BLACK BOT MD'
    let author = 'DEMONIO-dev'

    try {
        // جلب الملصق من الـ API
        let bratUrl = global.API('caliphdev', '/api/brat', { text: text })
        let stiker = await sticker(null, bratUrl, packname, author)

        if (stiker) {
            return await conn.sendFile(m.chat, stiker, 'sticker.webp', '', m, false, {
                contextInfo: {
                    externalAdReply: {
                        showAdAttribution: false,
                        title: 'GOKU BLACK BOT MD',
                        body: 'صانع ملصقات Brat ✍️',
                        mediaType: 1,
                        sourceUrl: 'https://github.com/DEMONIO-dev',
                        thumbnailUrl: 'https://telegra.ph/file/aea15921a50814cf331ae.jpg' // صورة البوت
                    }
                }
            })
        }
    } catch (e) {
        console.error(e)
        throw '*❌ حدث خطأ أثناء إنشاء الملصق، تأكد من أن الخدمة تعمل.*'
    }
}

handler.help = ['brat <نص>']
handler.tags = ['sticker']
handler.command = /^brat$/i

export default handler
