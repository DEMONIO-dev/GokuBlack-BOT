import { sticker } from '../lib/sticker.js'
import axios from 'axios'

let handler = async (m, { conn, args, usedPrefix, command }) => {
    // حقوق ثابتة للبوت والمطور
    let packname = 'GOKU BLACK BOT MD 🖤'
    let author = 'DEMONIO-dev 😈'

    let text
    if (args.length >= 1) {
        text = args.slice(0).join(' ')
    } else if (m.quoted && m.quoted.text) {
        text = m.quoted.text
    } else {
        throw `*⚠️ يرجى كتابة نص أو الرد على رسالة لصنع ملصق اقتباس*\n\n*مثال:* ${usedPrefix + command} هلا بالشباب`
    }

    if (!text) return m.reply('*⚠️ أين النص؟*')
    if (text.length > 50) return m.reply('*❌ النص طويل جداً! الحد الأقصى هو 50 حرفاً.*')

    // جلب الصورة الشخصية للمستخدم
    let pp = await conn.profilePictureUrl(m.sender, 'image').catch((_) => 'https://telegra.ph/file/a2ae6cbfa40f6eeea0cf1.jpg')

    m.reply('*⏳ جاري تصميم اقتباسك...*')

    try {
        const obj = {
            type: 'quote',
            format: 'png',
            backgroundColor: '#000000', // خلفية سوداء فخمة
            width: 512,
            height: 768,
            scale: 2,
            messages: [{
                entities: [],
                avatar: true,
                from: {
                    id: 1,
                    name: m.name,
                    photo: { url: pp }
                },
                text: text,
                replyMessage: {}
            }]
        }

        const json = await axios.post('https://bot.lyo.su/quote/generate', obj, {
            headers: { 'Content-Type': 'application/json' }
        })

        const buffer = Buffer.from(json.data.result.image, 'base64')
        
        // تحويل النتيجة لملصق مع الحقوق الثابتة
        let stiker = await sticker(buffer, false, packname, author)

        if (stiker) {
            return await conn.sendFile(m.chat, stiker, 'Quotly.webp', '', m, false, {
                contextInfo: {
                    externalAdReply: {
                        showAdAttribution: false,
                        title: 'GOKU BLACK BOT MD',
                        body: 'بواسطة: DEMONIO-dev | مصمم الاقتباسات 🖋️',
                        mediaType: 1,
                        sourceUrl: 'https://github.com/DEMONIO-dev',
                        thumbnailUrl: 'https://telegra.ph/file/aea15921a50814cf331ae.jpg'
                    }
                }
            })
        }
    } catch (e) {
        console.error(e)
        m.reply('*❌ حدث خطأ أثناء إنشاء الاقتباس.*')
    }
}

handler.help = ['qc']
handler.tags = ['sticker']
handler.command = /^(qc|اقتباس|قوال|قول)$/i

export default handler
