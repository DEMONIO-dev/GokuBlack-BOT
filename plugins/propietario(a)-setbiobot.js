let handler = async (m, {conn, text, usedPrefix, command}) => {
    // التحقق من وجود نص السيرة الذاتية (Bio)
    if (!text) throw `*⚠️ يرجى إدخال النص الذي تريد وضعه في وصف البوت (Bio).*\n\n*مثال:*\n${usedPrefix + command} GOKU BLACK BOT MD ⚡`
    
    try {
        // تحديث حالة الملف الشخصي (Bio)
        await conn.updateProfileStatus(text).catch((_) => _)
        
        let response = `*✅ تمت العملية بنجاح!*
        
*📝 الحالة الجديدة:* ${text}
*📢 تنبيه:* تم تحديث وصف البوت التعريفي ليراه الجميع الآن.`

        conn.reply(m.chat, response, m)
        
    } catch (e) {
        console.error(e)
        throw '*❌ عذراً، حدث خطأ أثناء محاولة تغيير الوصف.*'
    }
}

handler.help = ['setbotbio <text>']
handler.tags = ['owner']
// تعريب الأوامر
handler.command = /^(setbiobot|setbotbio|تغيير_الوصف|وضع_حالة)$/i
handler.owner = true // خاص بـ DEMONIO فقط

export default handler

