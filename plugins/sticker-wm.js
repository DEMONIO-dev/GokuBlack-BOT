import { addExif } from '../lib/sticker.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
    // التحقق من وجود ملصق مقتبس
    if (!m.quoted) throw `*⚠️ يرجى الرد على الملصق الذي تريد سرقته أو تغيير حقوقه*\n\n*مثال:* ${usedPrefix + command} حزمة | حقوق`

    let stiker = false
    try {
        // تقسيم النص المدخل (إذا لم يدخل المستخدم نصاً، سيستخدم البوت حقوقك التلقائية)
        let [packname, ...author] = text.split('|')
        author = (author || []).join('|')

        // الحقوق الافتراضية للبوت والمطور (إجبارية في حال لم يكتب المستخدم شيئاً)
        let defaultPackname = 'GOKU BLACK BOT MD 🖤'
        let defaultAuthor = 'DEMONIO-dev 😈'

        let mime = m.quoted.mimetype || ''
        if (!/webp/.test(mime)) throw '*❌ عذراً، يجب عليك الرد على ملصق فقط!*'

        let img = await m.quoted.download()
        if (!img) throw '*❌ فشل تحميل الملصق، حاول مرة أخرى.*'

        // إضافة الحقوق الجديدة للملصق
        stiker = await addExif(img, packname || defaultPackname, author || defaultAuthor)

    } catch (e) {
        console.error(e)
        if (Buffer.isBuffer(e)) stiker = e
    } finally {
        if (stiker) {
            await conn.sendFile(m.chat, stiker, 'sticker.webp', '', m, true, {
                contextInfo: {
                    forwardingScore: 200,
                    isForwarded: false,
                    externalAdReply: {
                        showAdAttribution: false,
                        title: 'GOKU BLACK BOT MD',
                        body: 'بواسطة: DEMONIO-dev | حقوق مسروقة 😎',
                        mediaType: 1,
                        sourceUrl: 'https://github.com/DEMONIO-dev',
                        thumbnailUrl: 'https://telegra.ph/file/aea15921a50814cf331ae.jpg'
                    }
                }
            }, { quoted: m })
        } else {
            throw '*❌ حدث خطأ أثناء محاولة تغيير حقوق الملصق.*'
        }
    }
}

handler.help = ['wm <الاسم>|<المؤلف>']
handler.tags = ['sticker']
handler.command = /^(سرقة|سرقه|حقوقي|robar|wm)$/i

export default handler
