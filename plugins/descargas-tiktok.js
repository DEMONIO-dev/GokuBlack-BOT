import axios from 'axios'
import fg from 'api-dylux'
import cheerio from 'cheerio'

let handler = async (m, { conn, text, args, usedPrefix, command }) => {
    let name = await conn.getName(m.sender)
    
    // التحقق من وجود رابط
    if (!text) throw `🥊 *يا ${name}، يرجى إدخال رابط تيك توك (TikTok) الصالح!*\n\n*مثال:*\n${usedPrefix + command} https://vm.tiktok.com/ZM6n8r8Dk/`
    
    // التحقق من صحة الرابط باستخدام Regex
    if (!/(?:https:?\/{2})?(?:w{3}|vm|vt|t)?\.?tiktok.com\/([^\s&]+)/gi.test(text)) {
        throw `❌ *عذراً يا ${name}، هذا ليس رابط تيك توك صالح!*`
    }

    await m.react('⏳')
    await m.reply(`⏳ *جاري تحميل الفيديو من تيك توك.. انتظر قليلاً يا ${name}*`)

    try {
        // المحاولة الأولى: API Dorratz (سريعة ومستقرة)
        const response = await axios.get(`https://api.dorratz.com/v2/tiktok-dl?url=${args[0]}`)
        if (response.data.status && response.data.data) {
            const videoData = response.data.data.media
            const videoUrl = videoData.org
            const author = response.data.data.author.nickname || 'غير معروف'
            
            await conn.sendMessage(m.chat, { 
                video: { url: videoUrl }, 
                caption: `✅ *تم التحميل بنجاح*\n👤 *صاحب الفيديو:* ${author}\n🚀 *GOKU BLACK BOT*` 
            }, { quoted: m })
            return await m.react('✅')
        }
    } catch {
        try {
            // المحاولة الثانية: API Dylux
            const p = await fg.tiktok(args[0])
            await conn.sendMessage(m.chat, { 
                video: { url: p.nowm }, 
                caption: `✅ *تم التحميل بواسطة GOKU BLACK*\n👤 *المستخدم:* ${p.author || 'TikTok User'}` 
            }, { quoted: m })
            return await m.react('✅')
        } catch (e) {
            console.log(e)
            await m.react('❌')
            m.reply(`❌ *عذراً يا ${name}، فشل تحميل الفيديو حالياً. تأكد أن الفيديو ليس خاصاً.*`)
        }
    }
}

handler.help = ['tiktok']
handler.tags = ['downloader']
handler.command = /^(tt|tiktok|تيك|تيكتوك)(dl|nowm)?$/i
handler.limit = 2
handler.register = true

export default handler
