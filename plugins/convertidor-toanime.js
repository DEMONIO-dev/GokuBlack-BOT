import uploadImage from '../lib/uploadImage.js'

const handler = async (m, {conn, text, args, usedPrefix, command}) => {
    const q = m.quoted ? m.quoted : m
    const mime = (q.msg || q).mimetype || q.mediaType || ''
    
    // التحقق من أن المرفق صورة
    if (!/image/g.test(mime)) throw `🥊 *يا ${name}، يجب عليك الرد على صورة أو إرسال صورة مع الأمر لتحويلها لأنمي!*`
    
    m.reply(`⏳ *جارٍ تحويل ملامحك إلى عالم الأنمي... انتظر قليلاً*`)
    
    try {
        const data = await q.download?.()
        const image = await uploadImage(data)
        
        // المحاولة الأولى: API Lolhuman
        try {
            const anime = `https://api.lolhuman.xyz/api/imagetoanime?apikey=${global.lolkeysapi}&img=${image}`
            await conn.sendFile(m.chat, anime, 'anime.jpg', '✨ *تم التحويل بواسطة GOKU BLACK BOT MD*', m)
            m.react('✅')
        } catch (i) {
            // المحاولة الثانية: API ZahwaZein
            try {
                const anime2 = `https://api.zahwazein.xyz/photoeditor/jadianime?url=${image}&apikey=${global.keysxxx}`
                await conn.sendFile(m.chat, anime2, 'anime.jpg', '✨ *تم التحويل بواسطة GOKU BLACK BOT MD*', m)
                m.react('✅')
            } catch (a) {
                // المحاولة الثالثة: API Caliph
                try {
                    const anime3 = `https://api.caliph.biz.id/api/animeai?img=${image}&apikey=caliphkey`
                    await conn.sendFile(m.chat, anime3, 'anime.jpg', '✨ *تم التحويل بواسطة GOKU BLACK BOT MD*', m)
                    m.react('✅')
                } catch (e) {
                    // فشل كل المحاولات
                    throw `❌ *للأسف يا حب، جميع السيرفرات مشغولة حالياً. حاول مجدداً لاحقاً.*`
                }
            }
        }
    } catch (err) {
        console.log(err)
        m.reply(`❗ *حدث خطأ أثناء رفع الصورة، تأكد من أن الصورة صالحة.*`)
    }
}

handler.help = ['toanime']
handler.tags = ['tools', 'anime']
handler.command = /^(jadianime|toanime|تحويل_انمي)$/i // أضفت أمراً بالعربية لسهولة الاستخدام

export default handler
