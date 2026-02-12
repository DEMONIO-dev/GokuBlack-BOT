let handler = async (m) => {
    // التحقق مما إذا كانت الدردشة محظورة أصلاً لتجنب الرسائل المكررة
    if (!global.db.data.chats[m.chat].isBanned) {
        return m.reply('*✨ هذه الدردشة ليست محظورة بالفعل، أنا متاح للخدمة!*')
    }

    // إلغاء الحظر في قاعدة البيانات
    global.db.data.chats[m.chat].isBanned = false

    let text = `*🥳 تهانينا! تم إلغاء الحظر عن هذه الدردشة.*\n\n*GOKU BLACK BOT MD* متاح الآن للرد على أوامركم. استمتعوا! ⚡`
    
    m.reply(text)
}

handler.help = ['unbanchat']
handler.tags = ['owner']
// تعريب الأوامر
handler.command = /^(unbanchat|فك_الحظر|تفعيل_الدردشة)$/i
handler.botAdmin = true // يتطلب أن يكون البوت مشرفاً لضمان التحكم الكامل
handler.admin = true    // متاح للمشرفين أو المطور

export default handler
