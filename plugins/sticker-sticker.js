import { sticker } from '../lib/sticker.js'
import uploadFile from '../lib/uploadFile.js'
import uploadImage from '../lib/uploadImage.js'
import { webp2png } from '../lib/webp2mp4.js'

let handler = async (m, { conn, args, usedPrefix, command }) => {
    let stiker = false
    let user = global.db.data.users[m.sender]
    
    // إعدادات الحقوق (تستخدم حقوق المستخدم المخصصة أو حقوق البوت الافتراضية)
    let packname = 'GOKU BLACK BOT MD'
    let author = 'DEMONIO-dev'

    // مؤقت زمني لمنع السبام (10 ثوانٍ)
    if (new Date() - user.lastmiming < 10000) {
        return await conn.reply(m.chat, `*⏳ يرجى الانتظار قليلاً قبل صنع ملصق آخر...*`, m)
    }

    try {
        let q = m.quoted ? m.quoted : m
        let mime = (q.msg || q).mimetype || q.mediaType || ''

        if (/webp|image|video/g.test(mime)) {
            // التحقق من مدة الفيديو (لا يتجاوز 7 ثوانٍ لضمان عمل الملصق المتحرك)
            if (/video/g.test(mime)) {
                if ((q.msg || q).seconds > 8) return m.reply('*⚠️ الفيديو طويل جداً! يجب ألا يتجاوز 7 ثوانٍ.*')
            }

            let img = await q.download?.()
            if (!img) throw `*⚠️ فشل التحميل! قم بالرد على (صورة/فيديو/GIF) لصنع ملصق.*`

            await conn.reply(m.chat, `*⏳ جاري تحويل طلبك إلى ملصق...*`, m)

            try {
                stiker = await sticker(img, false, packname, author)
            } catch (e) {
                console.error(e)
            } finally {
                if (!stiker) {
                    let out
                    if (/webp/g.test(mime)) out = await webp2png(img)
                    else if (/image/g.test(mime)) out = await uploadImage(img)
                    else if (/video/g.test(mime)) out = await uploadFile(img)
                    if (typeof out !== 'string') out = await uploadImage(img)
                    stiker = await sticker(false, out, packname, author)
                }
            }
        } else if (args[0]) {
            if (isUrl(args[0])) stiker = await sticker(false, args[0], packname, author)
            else return m.reply('*❌ رابط غير صالح! تأكد أنه ينتهي بـ jpg أو png.*')
        } else {
            throw `*⚠️ استخدم الأمر بالرد على صورة أو فيديو:*\n*${usedPrefix + command}*`
        }
    } catch (e) {
        console.error(e)
        if (!stiker) stiker = e
    } finally {
        if (stiker) {
            await conn.sendFile(m.chat, stiker, 'sticker.webp', '', m, true, {
                contextInfo: {
                    forwardingScore: 200,
                    isForwarded: false,
                    externalAdReply: {
                        showAdAttribution: false,
                        title: 'GOKU BLACK BOT MD',
                        body: 'بواسطة: DEMONIO-dev | صانع الملصقات ✨',
                        mediaType: 2,
                        sourceUrl: 'https://github.com/DEMONIO-dev',
                        thumbnailUrl: 'https://telegra.ph/file/aea15921a50814cf331ae.jpg'
                    }
                }
            }, { quoted: m })
        } else {
            m.reply('*❌ حدث خطأ غير متوقع، يرجى المحاولة مرة أخرى.*')
        }
    }
    user.lastmiming = new Date() * 1
}

handler.help = ['sticker']
handler.tags = ['sticker']
handler.command = ['s', 'sticker', 'stiker', 'ملصق', 'س']

export default handler

// دالة التحقق من الروابط
function isUrl(text) {
    return text.match(new RegExp(/https?:\/\/(www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_+.~#?&/=]*)(jpe?g|gif|png)/, 'gi'))
}
