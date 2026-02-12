let handler = async (m, {conn, text, usedPrefix, command}) => {
    // التحقق من وجود الاسم الجديد
    if (!text) throw `*⚠️ يرجى إدخال الاسم الجديد الذي تريد منحه للبوت.*\n\n*مثال:*\n${usedPrefix + command} GOKU BLACK BOT MD`
    
    // منع الأسماء الطويلة جداً التي قد لا يقبلها واتساب
    if (text.length > 25) throw `*❌ الاسم طويل جداً! الحد الأقصى هو 25 حرفاً.*`

    try {
        // تحديث اسم الملف الشخصي للبوت
        await conn.updateProfileName(text)
        
        let response = `*✅ تم تغيير اسم البوت بنجاح!*
        
*🆔 الاسم الجديد:* ${text}
*✨ ملاحظة:* قد يستغرق ظهور الاسم الجديد عند جميع المستخدمين بضع دقائق.`

        m.reply(response)
        
    } catch (e) {
        console.log(e)
        throw '*❌ عذراً، حدث خطأ أثناء محاولة تغيير الاسم. تأكد من أن البوت يمتلك الصلاحيات الكافية.*'
    }
}

handler.help = ['setbotname <text>']
handler.tags = ['owner']
// تعريب الأوامر
handler.command = /^(setbotname|تغيير_الاسم|اسم_البوت)$/i
handler.owner = true // خاص بـ DEMONIO فقط

export default handler
