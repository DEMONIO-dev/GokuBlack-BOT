let handler = async (m, {conn, args, usedPrefix, command}) => {
// التحقق من أن المستخدم أدخل نصاً للوصف الجديد
if (!args[0]) return m.reply(`*⚠️ تنبيه:* يرجى كتابة الوصف الجديد للمجموعة.\n\n*مثال:* ${usedPrefix + command} قوانين المجموعة: ممنوع الروابط.. إلخ.`)

try {
    // تحديث وصف المجموعة
    await conn.groupUpdateDescription(m.chat, args.join(' '))
    
    // رد التأكيد
    await m.reply(`✅ *تم تحديث وصف المجموعة بنجاح.*`)

} catch (e) {
    console.log(e)
    m.reply(`❌ *فشل التحديث:* تأكد من أن البوت مشرف وأن الوصف ليس طويلاً جداً.`)
}
}

handler.help = ['setdesc']
handler.tags = ['group']
// إضافة "الوصف" و "تغيير_الوصف" كأوامر عربية
handler.command = /^setdesk|setdesc|newdesc|وصف|الوصف|تغيير_الوصف$/i
handler.group = true
handler.admin = true
handler.botAdmin = true

export default handler
