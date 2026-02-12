import FormData from 'form-data'
import Jimp from 'jimp'

const handler = async (m, {conn, usedPrefix, command}) => {
    try {
        let q = m.quoted ? m.quoted : m
        let mime = (q.msg || q).mimetype || q.mediaType || ''

        // التحقق من وجود صورة
        if (!mime) throw `*⚠️ تنبيه:* يرجى إرسال صورة أو الرد على صورة باستخدام الأمر:\n*${usedPrefix + command}*`

        // التحقق من نوع الملف
        if (!/image\/(jpe?g|png)/.test(mime))
            throw `*⚠️ تنبيه:* صيغة الملف (${mime}) غير مدعومة. يرجى استخدام صورة فقط.`

        // رسالة بدء المعالجة
        m.reply('*⌛ جاري تحسين جودة الصورة، يرجى الانتظار...*')

        let img = await q.download?.()
        let pr = await remini(img, 'enhance')

        // إرسال الصورة المحسنة
        await conn.sendMessage(m.chat, { image: pr }, { quoted: m })
        await m.react('✅')

    } catch (e) {
        console.error(e)
        throw `*❌ خطأ:* فشلت العملية. يرجى المحاولة مرة أخرى لاحقاً.`
    }
}

handler.help = ['remini', 'hd', 'enhance']
handler.tags = ['ai', 'tools']
// إضافة "تصفية" و "دقة_عالية" و "توضيح" كأوامر عربية
handler.command = ['remini', 'hd', 'enhance', 'تصفية', 'دقة_عالية', 'توضيح']

export default handler

// دالة معالجة الصورة عبر API المحرك الذكي
async function remini(imageData, operation) {
    return new Promise(async (resolve, reject) => {
        const availableOperations = ['enhance', 'recolor', 'dehaze']
        if (!availableOperations.includes(operation)) {
            operation = availableOperations[0]
        }
        
        const baseUrl = 'https://inferenceengine.vyro.ai/' + operation + '.vyro'
        const formData = new FormData()
        
        formData.append('image', Buffer.from(imageData), {
            filename: 'enhance_image_body.jpg', 
            contentType: 'image/jpeg'
        })
        formData.append('model_version', 1, {
            'Content-Transfer-Encoding': 'binary', 
            contentType: 'multipart/form-data; charset=utf-8'
        })
        
        formData.submit({
            url: baseUrl,
            host: 'inferenceengine.vyro.ai',
            path: '/' + operation,
            protocol: 'https:',
            headers: {
                'User-Agent': 'okhttp/4.9.3', 
                'Connection': 'Keep-Alive', 
                'Accept-Encoding': 'gzip'
            }
        }, function (err, res) {
            if (err) reject(err)
            const chunks = []
            res.on('data', function (chunk) {
                chunks.push(chunk)
            })
            res.on('end', function () {
                resolve(Buffer.concat(chunks))
            })
            res.on('error', function (err) {
                reject(err)
            })
        })
    })
}
