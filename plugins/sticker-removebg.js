import uploadImage from '../lib/uploadImage.js'
import { sticker } from '../lib/sticker.js'
import fetch from 'node-fetch'

let handler = async (m, { conn, text, usedPrefix, command }) => {
    // إعدادات الحقوق
    let packname = 'GOKU BLACK BOT MD'
    let author = 'DEMONIO-dev'
    let stiker = false
    let json

    let q = m.quoted ? m.quoted : m
    let mime = (q.msg || q).mimetype || q.mediaType || ''

    try {
        if (/image/g.test(mime) && !/webp/g.test(mime)) {
            // جلب الصورة ورفعها
            let buffer = await q.download()
            let media = await uploadImage(buffer)
            
            // استدعاء API إزالة الخلفية
            let res = await fetch(`https://btch.us.kg/removebg?url=${media}`)
            json = await res.json()
            
            if (!json.status) throw '*❌ فشل إزالة الخلفية، جرب صورة أخرى.*'
            
            // تحويل النتيجة لملصق
            stiker = await sticker(false, json.result.urls, packname, author)
            
        } else if (text && isUrl(text)) {
            let res = await fetch(`https://btch.us.kg/removebg?url=${text.trim()}`)
            json = await res.json()
        } else {
            throw `*⚠️ يرجى الرد على صورة (jpg/png) لإزالة خلفيتها وتحويلها لملصق.*\n\n*استخدم:* ${usedPrefix + command}`
        }

        // إرسال الصورة بدون خلفية (PNG)
        await conn.sendMessage(m.chat, { image: { url: json.result.urls }, caption: '✅ تم إزالة الخلفية بنجاح!' }, { quoted: m })

        // إرسال الملصق الشفاف مع واجهة حقوقك
        await conn.sendFile(
            m.chat,
            stiker ? stiker : await sticker(false, json.result.urls, packname, author),
            'sticker.webp',
            '',
            m,
            true,
            {
                contextInfo: {
                    forwardingScore: 200,
                    isForwarded: false,
                    externalAdReply: {
                        showAdAttribution: false,
                        title: 'GOKU BLACK BOT MD',
                        body: 'بواسطة: DEMONIO-dev | مزيل الخلفية ✂️',
                        mediaType: 1,
                        sourceUrl: 'https://github.com/DEMONIO-dev',
                        thumbnailUrl: 'https://telegra.ph/file/aea15921a50814cf331ae.jpg'
                    }
                }
            },
            { quoted: m }
        )

    } catch (e) {
        console.error(e)
        m.reply(`*❌ حدث خطأ:* ${e}`)
    }
}

handler.help = ['removebg']
handler.tags = ['tool', 'sticker']
handler.command = /^(حذف_الخلفية|حذف_الخلفيه|removebg)$/i

export default handler

// دالة التحقق من الروابط
function isUrl(text) {
    const urlRegex = /^(https?):\/\/[^\s/$.?#]+\.(jpe?g|png)$/i
    return urlRegex.test(text)
}
