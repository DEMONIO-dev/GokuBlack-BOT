let handler = async (m, {conn, text, isROwner, isOwner}) => {
    // التحقق من وجود نص الرسالة
    if (text) {
        // حفظ رسالة الترحيب في قاعدة بيانات المجموعة
        global.db.data.chats[m.chat].sWelcome = text
        conn.reply(m.chat, `✅ *تم حفظ رسالة الترحيب بنجاح:*\n\n"${text}"`, m)
    } else {
        // رسالة تنبيه عند عدم إدخال نص، مع شرح المتغيرات المتاحة عادةً
        throw `⚠️ *تنبيه:* يرجى كتابة نص رسالة الترحيب.\n\n*مثال:* .ترحيب أهلاً بك يا @user في مجموعة @group\n\n> *ملاحظة: يمكنك استخدام @user لمنشن العضو و @group لاسم المجموعة.*`
    }
}

handler.help = ['setwelcome']
handler.tags = ['group']
// إضافة "ترحيب" و "تعيين_الترحيب" كأوامر عربية
handler.command = ['setwelcome', 'bienvenida', 'ترحيب', 'تعيين_الترحيب']
handler.botAdmin = true
handler.admin = true
handler.group = true

export default handler
