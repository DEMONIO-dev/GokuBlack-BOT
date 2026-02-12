import uploadFile from '../lib/uploadFile.js'
import uploadImage from '../lib/uploadImage.js'

let handler = async (m, {conn, text, usedPrefix, command}) => {
    // التحقق من وجود نص أو ملف مرفق
    if (!m.quoted && !text) throw `*⚠️ تنبيه:* يرجى إدخال نص أو الرد على (صورة/فيديو) لرفعه كحالة.\n\n*مثال:* \n*${usedPrefix + command}* أهلاً بكم في GOKU BLACK BOT MD`

    let media = false
    let mime = m.quoted?.mimetype || m.mimetype || ''
    let url = ''
    let caption = text || ''

    try {
        // إظهار رد فعل البدء
        await m.react('📤')

        if (/image|video/.test(mime)) {
            media = await m.quoted.download()
            if (/video/.test(mime)) {
                url = await uploadFile(media)
            } else {
                url = await uploadImage(media)
            }
        } else if (/webp/.test(mime)) {
            media = await m.quoted.download()
            url = await uploadFile(media)
        }

        // إرسال الحالة إلى قسم الحالات (status@broadcast)
        if (url && /image/.test(mime)) {
            await conn.sendMessage('status@broadcast', { image: { url }, caption })
        } else if (url && /video/.test(mime)) {
            await conn.sendMessage('status@broadcast', { video: { url }, caption })
        } else if (text) {
            await conn.sendMessage('status@broadcast', { text: caption })
        } else {
            throw '*❌ خطأ:* تعذر معالجة الملف لرفعه كحالة.'
        }

        // رسالة النجاح
        m.reply(`*✅ تم رفع الحالة بنجاح!*\n\n*ملاحظة:* لكي تظهر الحالة لديك، يجب أن يكون رقم البوت مسجلاً في جهات اتصالك، ويجب أن يكون البوت مسجلاً لرقمك أيضاً.`)
        await m.react('✨')

    } catch (e) {
        console.error(e)
        await m.react('❌')
        m.reply('*❌ عذراً:* حدث خطأ أثناء محاولة رفع الحالة.')
    }
}

handler.help = ['subirestado <نص/ميديا>']
handler.tags = ['tools']
// إضافة "رفع_حالة" و "حالة" كأوامر عربية
handler.command = /^subirestado|رفع_حالة|حالة$/i
handler.register = false

export default handler
