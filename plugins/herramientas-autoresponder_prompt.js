let handler = async (m, {conn, text, usedPrefix, command, isOwner, isAdmin, isROwner}) => {
    // التحقق من الصلاحيات (للمطور أو المشرفين فقط)
    if (!(isOwner || isAdmin || isROwner)) {
        return conn.reply(m.chat, '❌ *غير مسموح:* لا يمكنك تعديل ردود البوت التلقائية في هذه الدردشة. اطلب من المشرفين القيام بذلك.', m)
    }

    const chatData = global.db.data.chats[m.chat]

    if (text) {
        // إذا كان هناك تلقين (Prompt) موجود مسبقاً
        if (chatData.sAutorespond) {
            return conn.reply(
                m.chat,
                `⚠️ *تنبيه:* يوجد حالياً نظام رد مفعل:\n\n"${chatData.sAutorespond}"\n\n💡 *إذا أردت تغييره، استخدم الأمر بدون نص لحذف الحالي أولاً.*`,
                m
            )
        }

        // حفظ التلقين الجديد
        chatData.sAutorespond = text
        conn.reply(
            m.chat,
            `✅ *تم الحفظ بنجاح:*\n\nلقد حددت شخصية جديدة للبوت في هذه الدردشة.\n💬 الآن، قم بتفعيل الأمر عبر: *${usedPrefix}on autoresponder*\n\n> *تذكر منشن البوت أو الرد على رسالته لكي يبدأ بالرد بناءً على تعليماتك.*`,
            m
        )
    } else {
        // إذا تم استخدام الأمر بدون نص (للحذف أو الاستعلام)
        if (chatData.sAutorespond) {
            chatData.sAutorespond = ''
            conn.reply(m.chat, '🗑️ *تم حذف تعليمات الرد التلقائي بنجاح.*', m)
        } else {
            conn.reply(
                m.chat,
                `⚠️ *لا توجد تعليمات محددة لهذا الشات.*\n\n💡 *لضبط رد تلقائي، اكتب الأمر متبوعاً بالتعليمات التي تريدها.*\n\n*مثال:* \n*${usedPrefix + command}* كن مساعداً تقنياً خبيراً في البرمجة وأجب بأسلوب احترافي.`,
                m
            )
        }
    }
}

handler.help = ['autoresponder <text>']
handler.tags = ['group']
// إضافة "رد_تلقائي" و "تلقين" كأوامر عربية
handler.command = /^(autorespond|autoresponder|رد_تلقائي|تلقين)$/i
handler.group = true

export default handler
