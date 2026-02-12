import fetch from 'node-fetch'
import { sticker } from '../lib/sticker.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
    let name = await conn.getName(m.sender)
    
    // التحقق من الرابط
    if (!text) throw `🥊 *يا ${name}، يرجى إدخال رابط حزمة الملصقات!*\n\n*مثال:*\n${usedPrefix + command} https://getstickerpack.com/stickers/flork-memes-4-1`

    await m.react('📦')
    await m.reply(`⏳ *جاري جلب الحزمة وتحويلها إلى ملصقات يا ${name}... انتظر قليلاً.*`)

    try {
        let res = await fetch(`https://api.akuari.my.id/downloader/stickerpack?link=${text}`)
        let json = await res.json()
        
        // التحقق من وجود نتائج
        let stickersData = json.result || json
        if (!stickersData || stickersData.length === 0) throw 'لم يتم العثور على ملصقات.'

        for (let data of stickersData) {
            const stikers = await sticker(false, data, global.packname, global.author)
            await conn.sendFile(m.chat, stikers, 'sticker.webp', '', m, true, { 
                contextInfo: { 
                    forwardingScore: 200, 
                    isForwarded: true 
                } 
            })
            
            // تأخير لمدة 3 ثوانٍ بين كل ملصق لحماية البوت من الحظر (Anti-Ban)
            await delay(3000)
        }

        await m.react('✅')
        await m.reply(`✅ *تم إرسال كافة ملصقات الحزمة بنجاح!*`)

    } catch (e) {
        console.log(e)
        m.reply(`❌ *عذراً يا ${name}، حدث خطأ أثناء تحميل الحزمة. تأكد من صحة الرابط.*`)
        await m.react('❌')
    }
}

handler.help = ['stickerpack']
handler.tags = ['sticker']
handler.command = /^(stickerpack|حزمة_ملصقات|حزمة)$/i
handler.limit = 2
handler.register = true

export default handler

const delay = (time) => new Promise((res) => setTimeout(res, time))
