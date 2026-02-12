import fetch from 'node-fetch'
import { sticker } from '../lib/sticker.js'

let handler = async (m, { conn, args, usedPrefix, command }) => {
    let user = global.db.data.users[m.sender]
    
    // إعدادات الحقوق
    let packname = 'GOKU BLACK BOT MD'
    let author = 'DEMONIO-dev'

    if (!args[0]) throw `*⚠️ يرجى إدخال رابط حزمة ملصقات تيليجرام*\n\n*مثال:*\n${usedPrefix + command} https://t.me/addstickers/Alucard`
    
    if (!args[0].match(/(https:\/\/t.me\/addstickers\/)/gi)) throw '*❌ الرابط غير صحيح! يجب أن يكون رابط حزمة ملصقات تيليجرام.*'

    try {
        let packName = args[0].replace('https://t.me/addstickers/', '')
        // استخدام API تيليجرام (بواسطة توكن البوت المدمج)
        let gas = await fetch(`https://api.telegram.org/bot891038791:AAHWB1dQd-vi0IbH2NjKYUk-hqQ8rQuzPD4/getStickerSet?name=${encodeURIComponent(packName)}`)
        
        if (!gas.ok) throw '*❌ تعذر العثور على هذه الحزمة، تأكد من الرابط.*'
        
        let json = await gas.json()
        let total = json.result.stickers.length
        
        m.reply(`*✅ تم العثور على الحزمة!*\n📦 *العدد الإجمالي:* ${total}\n⏳ *وقت الإرسال المتوقع:* ${total * 3} ثانية تقريباً.\n\n_يتم الإرسال الآن..._`)

        for (let i = 0; i < total; i++) {
            // جلب معرف الملف (نستخدم الصور المصغرة لضمان السرعة والتوافق)
            let fileId = json.result.stickers[i].thumb ? json.result.stickers[i].thumb.file_id : json.result.stickers[i].file_id
            let gasIn = await fetch(`https://api.telegram.org/bot891038791:AAHWB1dQd-vi0IbH2NjKYUk-hqQ8rQuzPD4/getFile?file_id=${fileId}`)
            let jisin = await gasIn.json()
            
            let stiker = await sticker(
                false,
                'https://api.telegram.org/file/bot891038791:AAHWB1dQd-vi0IbH2NjKYUk-hqQ8rQuzPD4/' + jisin.result.file_path,
                packname,
                author
            )

            await conn.sendFile(m.chat, stiker, 'sticker.webp', '', m, true, {
                contextInfo: {
                    externalAdReply: {
                        showAdAttribution: false,
                        title: 'GOKU BLACK BOT MD',
                        body: `حزمة: ${json.result.title} ✨`,
                        mediaType: 1,
                        sourceUrl: 'https://github.com/DEMONIO-dev',
                        thumbnailUrl: 'https://telegra.ph/file/aea15921a50814cf331ae.jpg'
                    }
                }
            })
            
            // تأخير بسيط لمنع الحظر من واتساب (Cooldown)
            await delay(2500)
        }
        
        m.reply('*✅ اكتمل إرسال جميع الملصقات بنجاح!*')

    } catch (e) {
        console.error(e)
        m.reply('*❌ حدث خطأ أثناء سحب الملصقات.*')
    }
}

handler.help = ['stikertele <رابط>']
handler.tags = ['sticker', 'downloader']
handler.command = /^(ملصقات_تليجرام|تليجرام|stikertele(gram)?)$/i
handler.limit = 1
handler.register = true

export default handler

const delay = (time) => new Promise((res) => setTimeout(res, time))
