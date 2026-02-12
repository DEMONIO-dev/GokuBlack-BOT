let handler = async (m, {conn, usedPrefix, command}) => {
    // تحديد هوية البوت
    const botJid = conn.user.jid
    let q = m.quoted ? m.quoted : m
    let mime = (q.msg || q).mimetype || q.mediaType || ''

    // التحقق مما إذا كان الملف المرفق صورة
    if (/image/.test(mime)) {
        m.react('📸')
        let img = await q.download()
        
        if (!img) throw `*⚠️ فشل تحميل الصورة، يرجى المحاولة مرة أخرى.*`

        try {
            // تحديث صورة البروفايل
            await conn.updateProfilePicture(botJid, img)
            
            let response = `*✅ تمت العملية بنجاح!*
            
*🖼️ الحالة:* تم تحديث صورة بروفايل GOKU BLACK BOT MD.
*✨ ملاحظة:* قد تستغرق الصورة بضع ثوانٍ لتظهر عند جميع المستخدمين.`

            m.reply(response)
        } catch (e) {
            console.error(e)
            m.reply('*❌ حدث خطأ أثناء محاولة تغيير الصورة. تأكد من أن الصورة ليست تالفة.*')
        }
    } else {
        // رسالة في حال لم يتم إرفاق صورة
        throw `*⚠️ يرجى الرد على صورة أو إرسال صورة مع كتابة الأمر:* \n*${usedPrefix + command}*`
    }
}

handler.help = ['setppbot']
handler.tags = ['owner']
// تعريب الأوامر لتناسب هوية البوت
handler.command = /^setppbot|cambiafoto|fotobot|تغيير_الصورة|صورة_البوت$/i
handler.owner = true // حصري لـ DEMONIO فقط

export default handler
