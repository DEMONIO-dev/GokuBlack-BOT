import uploadImage from '../lib/uploadImage.js'
import { sticker } from '../lib/sticker.js'

// التأثيرات المتاحة
const effects = ['jail', 'gay', 'glass', 'wasted', 'triggered', 'lolice', 'simpcard', 'horny']

let handler = async (m, { conn, usedPrefix, command, text }) => {
    let user = global.db.data.users[m.sender]
    
    // إعدادات الحقوق
    let packname ='GOKU BLACK BOT MD'
    let author = 'DEMONIO-dev'
    
    let effect = text.trim().toLowerCase()

    // التحقق من صحة التأثير المدخل
    if (!effects.includes(effect)) throw `
*⚠️ يرجى استخدام الأمر مع تحديد التأثير المطلوب:*
*${usedPrefix + command} [التأثير]*

*مثال:*
*${usedPrefix + command} wasted*

*🎭 التأثيرات المتاحة:*
${effects.map((e) => `_» ${e}_`).join('\n')}

*نصيحة:* قم بالرد على صورة عند كتابة الأمر.
`.trim()

    let q = m.quoted ? m.quoted : m
    let mime = (q.msg || q).mimetype || ''

    if (!mime) throw '*⚠️ لم يتم العثور على صورة! يرجى الرد على صورة لتطبيق التأثير عليها.*'
    if (!/image\/(jpe?g|png)/.test(mime)) throw '*❌ يجب أن تكون الصورة بصيغة JPG أو PNG.*'

    m.reply('*⏳ جاري تصميم الملصق بالتأثير المطلوب...*')

    try {
        let img = await q.download()
        let url = await uploadImage(img)
        
        // استدعاء الـ API الخاص بالتأثيرات (Canvas)
        let apiUrl = global.API('https://some-random-api.com/canvas/', encodeURIComponent(effect), {
            avatar: url
        })

        let stiker = await sticker(null, apiUrl, packname, author)
        
        if (stiker) {
            await conn.sendFile(m.chat, stiker, 'stickmaker.webp', '', m, false, {
                contextInfo: {
                    externalAdReply: {
                        showAdAttribution: false,
                        title: 'GOKU BLACK BOT MD',
                        body: `تم تطبيق تأثير: ${effect} ✨`,
                        mediaType: 1,
                        sourceUrl: 'https://github.com/DEMONIO-dev',
                        thumbnailUrl: 'https://telegra.ph/file/aea15921a50814cf331ae.jpg'
                    }
                }
            })
        }
    } catch (e) {
        console.error(e)
        // في حال فشل التحويل لملصق، يتم إرسالها كصورة
        let apiUrl = `https://some-random-api.com/canvas/${encodeURIComponent(effect)}?avatar=${url}`
        await conn.sendFile(m.chat, apiUrl, 'error.png', '*✅ إليك الصورة بالتأثير، تعذر تحويلها لملصق حالياً.*', m)
    }
}

handler.help = ['stickmaker <تأثير>']
handler.tags = ['sticker']
handler.command = /^(stickmaker|صانع_تأثيرات|تأثير_ملصق|cs)$/i

export default handler
