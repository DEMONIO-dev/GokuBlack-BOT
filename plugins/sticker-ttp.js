import { sticker } from '../lib/sticker.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
    // حقوق ثابتة لا تتغير (بناءً على طلبك يا زعيم)
    let packname = 'GOKU BLACK BOT MD 🖤'
    let author = 'DEMONIO-dev 😈'

    // جلب النص من الرسالة أو من الرسالة المقتبسة
    let teks = text ? text : m.quoted && m.quoted.text ? m.quoted.text : false
    
    if (!teks) throw `*⚠️ يرجى كتابة النص الذي تريد تحويله لملصق*\n\n*مثال:*\n*${usedPrefix + command}* هلا والله`

    try {
        // استدعاء الـ API لصناعة الملصق الملون
        let apiUrl = global.API('xteam', '/ttp', { file: '', text: teks })
        let stiker = await sticker(null, apiUrl, packname, author)

        if (stiker) {
            return await conn.sendFile(m.chat, stiker, 'sticker.webp', '', m, false, {
                contextInfo: {
                    externalAdReply: {
                        showAdAttribution: false,
                        title: 'GOKU BLACK BOT MD',
                        body: 'بواسطة: DEMONIO-dev | نص ملون 🎨',
                        mediaType: 1,
                        sourceUrl: 'https://github.com/DEMONIO-dev',
                        thumbnailUrl: 'https://telegra.ph/file/aea15921a50814cf331ae.jpg'
                    }
                }
            })
        }
    } catch (e) {
        console.error(e)
        throw '*❌ حدث خطأ أثناء إنشاء الملصق النصي.*'
    }
}

handler.help = ['ttp <نص>']
handler.tags = ['sticker']
handler.command = /^(ttp|ttp6|نص_ملون)$/i

export default handler
