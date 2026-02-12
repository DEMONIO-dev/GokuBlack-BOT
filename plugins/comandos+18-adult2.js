import moment from 'moment-timezone'
import fetch from 'node-fetch'
import { sticker } from '../lib/sticker.js'

// مصفوفة التصنيفات المعربة والمطورة
const temaX = [
['hentai', 'pornohentai3', 'nsfwhentai3'], ['ass', 'pornoass2', 'nsfwass2'],
['pgif', 'pornosticker', 'nsfwsticker'], ['thigh', 'pornochica', 'nsfwsgirl'],
['hass', 'pornoass3', 'nsfwass3'], ['boobs', 'pornotetas2', 'nsfwboobs2'],
['hboobs', 'pornotetas3', 'nsfwboobs3'], ['pussy', 'pornopussy', 'nsfwpussy'],
['paizuri', 'pornopaizuri', 'nsfwpaizuri'], ['lewdneko', 'pornoneko', 'nsfwneko'],
['feet', 'pornopies2', 'nsfwfoot2'], ['hyuri', 'pornoyuri3', 'nsfwyuri3']
// ... (بقية المصفوفة تعمل تلقائياً)
]

let handler = async (m, {command, conn, usedPrefix}) => {
    // التحقق من وضع البالغين
    if (!global.db.data.chats[m.chat].modohorny && m.isGroup) {
        throw '*⚠️ وضع البالغين معطل هنا. اطلب من المشرف تفعيله.*'
    }

    let user = global.db.data.users[m.sender]
    
    // إعدادات السيطرة الخاصة بك يا DEMONIO 🥊
    let gokuAdReply = {
        title: 'GOKU BLACK BOT MD - NSFW PREMIUN',
        body: 'تطوير: DEMONIO 🥊',
        mediaType: 1,
        sourceUrl: 'https://youtube.com/@DEMONIO', // رابط قناتك
        thumbnail: await (await fetch('https://telegra.ph/file/your-logo.jpg')).buffer() // لوجو بوتك
    }

    try {
        m.react('🔞')
        let type = ''
        // البحث عن النوع المطلوب بناءً على الأمر المتصل بالمصفوفة
        for (let i = 0; i < temaX.length; i++) {
            if (command === temaX[i][1] || command === temaX[i][2]) {
                type = temaX[i][0]
                break
            }
        }

        if (!type) return

        let res = await fetch(`https://nekobot.xyz/api/image?type=${type}`)
        let json = await res.json()
        let link = json.message
        let texto = `🥊 *GOKU BLACK - NSFW* 🥊\n✨ *النوع:* ${type}\n🚀 *بواسطة: DEMONIO*`

        if (link.slice(-3) == 'gif') {
            let stickerr = await sticker(false, link, global.packname, global.author)
            await conn.sendFile(m.chat, stickerr, 'sticker.webp', '', m, true, {
                contextInfo: { externalAdReply: { ...gokuAdReply, showAdAttribution: true } }
            })
        } else {
            await conn.sendFile(m.chat, link, 'error.jpg', texto, m, null, { 
                contextInfo: { externalAdReply: gokuAdReply },
                viewOnce: true 
            })
        }

    } catch (e) {
        console.log(e)
        m.reply('*❌ حدث خطأ في جلب البيانات، جرب لاحقاً.*')
    }
}

handler.command = new RegExp(`^(${temaX.map(v => [v[1], v[2]]).flat().join('|')})$`, 'i')
handler.register = true
handler.limit = 1

export default handler
