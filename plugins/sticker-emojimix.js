import { sticker } from '../lib/sticker.js'
import fetch from 'node-fetch'

let handler = async (m, { conn, text, usedPrefix, command }) => {
    // إعدادات الحقوق داخل الملصق
    let packname = 'GOKU BLACK BOT MD'
    let author = 'DEMONIO-dev'

    // التحقق من المدخلات
    if (!text || !text.includes('+')) {
        throw `*⚠️ يرجى إرسال إيموجيين ووضع علامة + بينهما*\n\n*مثال:*\n*${usedPrefix + command}* 😎+🤡`
    }

    try {
        let [emoji1, emoji2] = text.split('+').map(e => e.trim())
        
        // رابط API من Tenor (Emoji Kitchen)
        let res = await fetch(`https://tenor.googleapis.com/v2/featured?key=AIzaSyAyimkuYQYF_FXVALexPuGQctUWRURdCYQ&contentfilter=high&media_filter=png_transparent&component=proactive&collection=emoji_kitchen_v5&q=${encodeURIComponent(emoji1)}_${encodeURIComponent(emoji2)}`)
        
        let json = await res.json()
        
        if (!json.results || json.results.length === 0) {
            throw '*❌ للأسف، لا يمكن دمج هذين الإيموجيين. جرب مجموعات أخرى!*'
        }

        // جلب أول نتيجة (الأكثر دقة)
        let resultUrl = json.results[0].url
        let stiker = await sticker(false, resultUrl, packname, author)

        if (stiker) {
            await conn.sendFile(m.chat, stiker, 'sticker.webp', '', m, false, {
                contextInfo: {
                    externalAdReply: {
                        showAdAttribution: false,
                        title: 'GOKU BLACK BOT MD',
                        body: 'بواسطة: DEMONIO-dev | دمج الإيموجي 🧬',
                        mediaType: 1,
                        sourceUrl: 'https://github.com/DEMONIO-dev',
                        thumbnailUrl: 'https://telegra.ph/file/aea15921a50814cf331ae.jpg'
                    }
                }
            })
        }
    } catch (e) {
        console.error(e)
        m.reply('*❌ حدث خطأ أو أن الإيموجي غير مدعوم للدمج حالياً.*')
    }
}

handler.help = ['emojimix <emoji+emoji>']
handler.tags = ['fun']
handler.command = /^(دمج|مكس|emojimix|combinar)$/i

export default handler
