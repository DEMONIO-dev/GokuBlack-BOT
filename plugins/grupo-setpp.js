let handler = async (m, {conn, usedPrefix, command}) => {
    // تحديد ما إذا كان المستخدم قد أرسل صورة أو قام بالرد على واحدة
    let q = m.quoted ? m.quoted : m
    let mime = (q.msg || q).mimetype || q.mediaType || ''

    // التحقق من أن الملف المرسل هو صورة
    if (/image/.test(mime)) {
        try {
            let img = await q.download()
            if (!img) return m.reply(`*⚠️ تنبيه:* فشل تحميل الصورة، حاول مرة أخرى.`)

            // تحديث صورة ملف المجموعة
            await conn.updateProfilePicture(m.chat, img)
            m.reply(`✅ *تم تحديث صورة المجموعة بنجاح.*`)

        } catch (e) {
            console.error(e)
            m.reply(`❌ *خطأ:* تأكد من أن البوت مشرف في المجموعة.`)
        }
    } else {
        // رسالة تنبيه في حال لم يتم إرفاق صورة
        m.reply(`*⚠️ تنبيه:* يرجى الرد على صورة لتكون هي الخلفية الجديدة للمجموعة.\n\n*مثال:* قم بالرد على صورة واكتب \`${usedPrefix + command}\``)
    }
}

handler.help = ['setppgc']
handler.tags = ['group']
// إضافة "تغيير_الصورة" و "خلفية" كأوامر عربية
handler.command = /^setpp(group|grup|gc)|تغيير_الصورة|خلفية$/i
handler.group = true
handler.admin = true
handler.botAdmin = true

export default handler
