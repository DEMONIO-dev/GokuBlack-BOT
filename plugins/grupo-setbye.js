let handler = async (m, {conn, text, isROwner, isOwner}) => {
    // التحقق من وجود نص الرسالة
    if (text) {
        // حفظ رسالة الوداع في قاعدة بيانات المجموعة
        global.db.data.chats[m.chat].sBye = text
        conn.reply(m.chat, `✅ *تم حفظ رسالة الوداع بنجاح:*\n\n"${text}"`, m)
    } else {
        // رسالة تنبيه عند عدم إدخال نص
        throw `⚠️ *تنبيه:* يرجى كتابة نص رسالة الوداع.\n\n*مثال:* .وداعا مع السلامة يا @user`
    }
}

handler.help = ['setbye']
handler.tags = ['group']
// إضافة "وداعا" و "تعيين_الوداع" كأوامر عربية
handler.command = ['setbye', 'despedida', 'وداعا', 'تعيين_الوداع']
handler.botAdmin = true
handler.admin = true
handler.group = true

export default handler
