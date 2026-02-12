import uploadImage from '../lib/uploadImage.js'
import { sticker } from '../lib/sticker.js'

// قائمة التأثيرات المتاحة في الـ API
const effects = ['greyscale', 'invert', 'brightness', 'threshold', 'sepia', 'red', 'green', 'blue', 'blurple', 'pixelate', 'blur']

let handler = async (m, { conn, usedPrefix, command, text }) => {
    let user = global.db.data.users[m.sender]
    
    // إعدادات الحقوق (تلقائية من إعدادات المستخدم أو البوت)
    let packname = 'GOKU BLACK BOT MD'
    let author = 'DEMONIO-dev'
    
    let effect = text.trim().toLowerCase()

    // التحقق من اختيار التأثير بشكل صحيح
    if (!effects.includes(effect)) throw `
*⚠️ يرجى استخدام الأمر بالطريقة الصحيحة مع اختيار فلتر:*
*${usedPrefix + command} [الفلتر]*

*مثال:*
*${usedPrefix + command} blue*

*✨ الفلاتر المتاحة:*
${effects.map((effect) => `_» ${effect}_`).join('\n')}

*نصيحة:* قم بالرد على صورة عند كتابة الأمر.
`.trim()

    let q = m.quoted ? m.quoted : m
    let mime = (q.msg || q).mimetype || ''

    if (!mime) throw '*⚠️ لم يتم العثور على صورة! يرجى الرد على صورة لتطبيق الفلتر عليها.*'
    if (!/image\/(jpe?g|png)/.test(mime)) throw '*❌ يجب أن يكون الملف بصيغة JPG أو PNG.*'

    m.reply('*⏳ جاري معالجة الصورة وإضافة الفلتر...*')

    try {
        let img = await q.download()
        let url = await uploadImage(img)
        
        // استدعاء الـ API الخاص بالفلاتر
        let apiUrl = global.API('https://some-random-api.com/canvas/', encodeURIComponent(effect), {
            avatar: url
        })

        let stiker = await sticker(null, apiUrl, packname, author)
        
        if (stiker) {
            await conn.sendFile(m.chat, stiker, 'filter.webp', '', m, false, {
                contextInfo: {
                    externalAdReply: {
                        showAdAttribution: false,
                        title: 'GOKU BLACK BOT MD',
                        body: `تأثير: ${effect} 🎨`,
                        mediaType: 1,
                        sourceUrl: 'https://github.com/DEMONIO-dev',
                        thumbnailUrl: 'https://telegra.ph/file/aea15921a50814cf331ae.jpg'
                    }
                }
            })
        }
    } catch (e) {
        console.error(e)
        m.reply('*❌ حدث خطأ أثناء التحويل، سأقوم بإرسالها كصورة بدلاً من ملصق.*')
        // محاولة جلب الرابط المباشر في حال فشل تحويله لملصق
        let apiUrl = `https://some-random-api.com/canvas/${encodeURIComponent(effect)}?avatar=${url}`
        await conn.sendFile(m.chat, apiUrl, 'filter.png', '*✅ إليك الصورة بالفلتر المطلوب*', m)
    }
}

handler.help = ['stikerfilter <فلتر>']
handler.tags = ['sticker']
handler.command = /^(فلتر_ملصق|فلتر|stickerfilter|stikerfilter|stickerefecto)$/i

export default handler
