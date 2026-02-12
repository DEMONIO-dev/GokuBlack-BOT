import uploadFile from '../lib/uploadFile.js'
import uploadImage from '../lib/uploadImage.js'
import fetch from 'node-fetch'

const handler = async (m) => {
    const q = m.quoted ? m.quoted : m
    const mime = (q.msg || q).mimetype || ''
    
    // التحقق من وجود ملف للرفع
    if (!mime) throw `🥊 *يا ${neme}، قم بالرد على (صورة/فيديو/ملف) لتحويله إلى رابط مباشر!*`
    
    m.reply(`⏳ *جارٍ الرفع إلى السحابة... انتظر قليلاً يا بطل*`)
    
    try {
        const media = await q.download()
        // تحديد السيرفر بناءً على نوع الملف
        let isImage = /image\/(png|jpe?g|gif)|video\/mp4/.test(mime)
        let link = await (isImage ? uploadImage : uploadFile)(media)
        
        // محاولة تقصير الرابط لجعله أجمل
        try {
            let shorted = await shortUrl(link)
            let caption = `🥊 *GOKU BLACK - UPLOADER* 🥊\n\n`
            caption += `🔗 *الرابط المباشر:* ${link}\n`
            caption += `✂️ *الرابط القصير:* ${shorted}\n\n`
            caption += `🚀 *بواسطة: DEMONIO*`
            
            m.reply(caption)
        } catch {
            // إذا فشل التقصير، نرسل الرابط الأصلي
            m.reply(`🔗 *الرابط المباشر:* ${link}`)
        }
        
        m.react('✅')

    } catch (e) {
        console.log(e)
        m.reply(`❌ *فشل الرفع! السيرفر قد يكون ممتلئاً أو حجم الملف كبيراً جداً.*`)
    }
}

handler.help = ['tourl']
handler.tags = ['tools']
handler.command = /^(tourl|upload|رابط|رفع)$/i

export default handler

// دالة تقصير الروابط
async function shortUrl(url) {
    let res = await fetch(`https://tinyurl.com/api-create.php?url=${url}`)
    return await res.text()
}
