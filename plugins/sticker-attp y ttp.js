import { sticker } from '../lib/sticker.js'
import fetch from 'node-fetch'

let handler = async (m, { conn, text, usedPrefix, command }) => {
    let user = global.db.data.users[m.sender]
    
    // إعدادات الحقوق داخل الملصق (Exif)
    let f = 'GOKU BLACK BOT MD'
    let g = 'DEMONIO-dev'

    // التحقق من وجود نص
    if (!text) throw `*⚠️ يرجى كتابة النص الذي تريد تحويله لملصق*\n\n*مثال:*\n*${usedPrefix + command}* هلا والله`

    let teks = encodeURI(text)

    // الرابط الأساسي لـ API (تأكد من وجود مفتاح API في ملف الإعدادات)
    let apiUrl = `${global.APIs.fgmods.url}/maker/${command}?text=${teks}&apikey=${global.APIs.fgmods.key}`

    try {
        let stiker = await sticker(null, apiUrl, f, g)
        
        if (stiker) {
            await conn.sendFile(m.chat, stiker, 'sticker.webp', '', m, true, {
                contextInfo: {
                    forwardingScore: 200,
                    isForwarded: false,
                    externalAdReply: {
                        showAdAttribution: false,
                        title: 'GOKU BLACK BOT MD',
                        body: 'بواسطة: DEMONIO-dev',
                        mediaType: 2,
                        sourceUrl: 'https://github.com/DEMONIO-dev',
                        thumbnailUrl: 'https://telegra.ph/file/aea15921a50814cf331ae.jpg' // صورة البوت
                    }
                }
            }, { quoted: m })
        }
    } catch (e) {
        console.error(e)
        throw '*❌ حدث خطأ أثناء الاتصال بـ API، تأكد من صلاحية المفتاح.*'
    }
}

handler.help = ['attp', 'ttp']
handler.tags = ['sticker']
handler.command = /^(attp|ttp|ttp2|ttp3|ttp4|attp2)$/i
handler.register = true

export default handler
