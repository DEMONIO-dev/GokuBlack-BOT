let handler = async (m, {conn, args, text, usedPrefix, command}) => {
// التحقق من أن المستخدم أدخل الاسـم الجديد
if (!text) return m.reply(`*⚠️ تنبيه:* يرجى كتابة الاسم الجديد الذي تريده للمجموعة.\n\n*مثال:* ${usedPrefix + command} ملوك السايان`)

try {
    // تحديث اسم المجموعة
    await conn.groupUpdateSubject(m.chat, text)
    
    // رد التأكيد بنجاح العملية
    await m.reply(`✅ *تم تغيير اسم المجموعة بنجاح إلى:*\n\n"${text}"`)

} catch (e) {
    console.error(e)
    m.reply(`❌ *فشل التغيير:* تأكد أن البوت مشرف وأن الاسم لا يتجاوز 25 حرفاً.`)
}
}

handler.help = ['setname']
handler.tags = ['group']
// إضافة "الاسم" و "تغيير_الاسم" كأوامر عربية
handler.command = /^(setname|newnombre|الاسم|اسم|تغيير_الاسم)$/i
handler.group = true
handler.admin = true
handler.botAdmin = true

export default handler
