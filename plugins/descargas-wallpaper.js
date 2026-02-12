import { wallpaper } from '@bochilteam/scraper'

let handler = async (m, { conn, text, usedPrefix, command }) => {
    let name = await conn.getName(m.sender)

    // التحقق من النص
    if (!text) throw `🥊 *يا ${name}، يرجى كتابة اسم الخلفية التي تبحث عنها!*\n\n*مثال:*\n${usedPrefix + command} Goku Black`

    await m.react('🖼️')

    try {
        // جلب الخلفيات
        const res = await wallpaper(text)
        
        // اختيار صورة عشوائية من النتائج لزيادة التنوع
        const img = res[Math.floor(Math.random() * res.length)]

        if (!img) throw 'لم يتم العثور على نتائج'

        let caption = `
🥊 *GOKU BLACK - WALLPAPER* 🥊
━━━━━━━━━━━━━━━━━━━━━━
✨ *البحث:* ${text}
👤 *المستخدم:* ${name}
━━━━━━━━━━━━━━━━━━━━━━
✅ *بواسطة GOKU BLACK BOT MD*`.trim()

        // إرسال الصورة
        await conn.sendFile(m.chat, img, 'wallpaper.jpg', caption, m)
        await m.react('✅')

    } catch (e) {
        console.log(e)
        m.reply(`❌ *عذراً يا ${name}، لم أتمكن من العثور على خلفيات لـ "${text}".*`)
        await m.react('❌')
    }
}

handler.help = ['wallpaper']
handler.tags = ['downloader', 'internet']
handler.command = /^(wp|wallpaper|خلفية|خلفيات)$/i
handler.register = true
handler.limit = 1
handler.level = 2 // خفضت المستوى ليكون متاحاً للجميع

export default handler
