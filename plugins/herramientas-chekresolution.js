// تم التعديل بواسطة GOKU BLACK BOT MD
import jimp from 'jimp'
import uploadImage from '../lib/uploadImage.js'

let handler = async (m, {conn, usedPrefix, command}) => {
    let q = m.quoted ? m.quoted : m
    let mime = (q.msg || q).mimetype || ''
    
    // التحقق من وجود صورة
    if (!mime) throw `*⚠️ يا DEMONIO، يرجى الرد على صورة لفحص دقتها.*`

    // إظهار رد فعل الانتظار
    m.react('🔍')

    try {
        let media = await q.download()
        let isMedia = /image\/(png|jpe?g|gif)/.test(mime)
        if (!isMedia) throw '*❌ هذا النوع من الملفات غير مدعوم، يرجى إرسال صورة.*'

        // رفع الصورة للحصول على رابط مباشر ومعالجة الأبعاد
        let link = await uploadImage(media)
        let source = await jimp.read(link)
        let height = source.getHeight()
        let width = source.getWidth()

        let format = `
*📊 فحص دقة الصورة 📊*

*📏 الأبعاد:* ${width} x ${height}
*↔️ العرض:* ${width} بكسل
*↕️ الارتفاع:* ${height} بكسل

*🔗 رابط الصورة:*
${link}

> *GOKU BLACK BOT MD*`.trim()

        m.reply(format)

    } catch (e) {
        console.error(e)
        m.reply('❌ *خطأ:* فشل معالجة الصورة. تأكد من إرسال ملف صالح.')
    }
}

handler.help = ['cekresolution']
handler.tags = ['tools']
// إضافة "دقة" و "جودة" كأوامر عربية
handler.command = /^(cekreso(lution)?|calidadimg|qualityimg|دقة|جودة|ابعاد)$/i

export default handler
