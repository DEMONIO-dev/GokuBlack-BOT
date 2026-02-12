import fetch from 'node-fetch'

let handler = async (m, { conn, args, text, command, usedPrefix }) => {
    let name = await conn.getName(m.sender)
    
    // التحقق من إدخال اسم المستخدم
    if (!text) throw `🥊 *يا ${name}، يرجى إدخال اسم مستخدم تيك توك (Username)!*\n\n*مثال:*\n${usedPrefix + command} goku_black_bot`

    await m.react('📸')

    try {
        // جلب الصورة من API
        let res = `https://api.lolhuman.xyz/api/pptiktok/${text}?apikey=${lolkeysapi}`
        
        let caption = `
🥊 *GOKU BLACK - TIKTOK PHOTO*
━━━━━━━━━━━━━━━━━━━━━━
👤 *الحساب:* @${text}
✨ *تم الجلب بواسطة GOKU BLACK*
━━━━━━━━━━━━━━━━━━━━━━`.trim()

        await conn.sendFile(m.chat, res, 'tiktok_profile.jpg', caption, m)
        await m.react('✅')

    } catch (e) {
        console.log(e)
        m.reply(`❌ *عذراً يا ${name}، لم أتمكن من العثور على صورة لهذا الحساب. تأكد من الاسم الصحيح.*`)
        await m.react('❌')
    }
}

handler.help = ['tiktokfoto']
handler.tags = ['downloader', 'tools']
handler.command = /^(tiktokfoto|tiktokphoto|تيك_صورة|بروفايل_تيك)$/i
handler.limit = 1
handler.register = true

export default handler
