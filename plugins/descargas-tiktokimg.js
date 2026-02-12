import fetch from 'node-fetch'

let handler = async (m, { conn, text, usedPrefix, command }) => {
    let name = await conn.getName(m.sender)

    // التحقق من وجود الرابط
    if (!text) throw `🥊 *يا ${name}، يرجى إدخال رابط صور تيك توك (Slide) الصالح!*`
    
    // التحقق من صحة الرابط
    if (!text.includes('tiktok.com')) {
        throw `❌ *عذراً يا ${name}، هذا ليس رابط تيك توك صالح!*`
    }

    await m.react('📸')

    try {
        let res = await fetch(`https://api.lolhuman.xyz/api/tiktokslide?apikey=${global.lolkeysapi}&url=${text}`)
        let anu = await res.json()

        if (anu.status != '200') throw new Error('فشل جلب البيانات من المصدر.')
        
        let images = anu.result
        if (!images || images.length == 0) throw new Error('لا توجد صور في هذا الرابط.')

        await m.reply(`⏳ *جاري إرسال ${images.length} صورة.. انتظر قليلاً يا ${name}*`)

        let count = 0
        for (let x of images) {
            if (count == 0) {
                // إرسال الصورة الأولى مع الكابشن في المجموعة
                await conn.sendMessage(m.chat, { 
                    image: { url: x }, 
                    caption: `✅ *تم تحميل الصور بنجاح*\n📦 *العدد:* ${images.length} صورة\n🚀 *GOKU BLACK BOT*` 
                }, { quoted: m })
            } else {
                // إرسال باقي الصور
                await conn.sendMessage(m.chat, { image: { url: x } }, { quoted: m })
            }
            count++
        }
        
        await m.react('✅')

    } catch (e) {
        console.log(e)
        m.reply(`❌ *حدث خطأ أثناء تحميل الصور. تأكد أن الرابط يحتوي على "صور متتابعة" وليس فيديو.*`)
        await m.react('❌')
    }
}

handler.help = ['tiktokimagen']
handler.tags = ['downloader']
handler.command = /^(ttimagen|tiktokimagen|تيك_صور)$/i
handler.register = true
handler.level = 2 // قمت بخفض المستوى ليكون متاحاً لعدد أكبر من المستخدمين
handler.limit = 3

export default handler
