const handler = async (m, {conn, isROwner, text}) => {
    // التأكد من أن البوت يعمل عبر نظام المراقبة (Index.js) للسماح بإعادة التشغيل
    if (!process.send) throw '*⚠️ لا يمكن إعادة التشغيل يدوياً.*\n*يرجى التأكد من تشغيل البوت باستخدام: node index.js*'

    // تأثير البداية
    const {key} = await conn.sendMessage(m.chat, {text: '🚀 *جاري التحضير لإعادة التشغيل...*'}, {quoted: m})
    
    await delay(1000 * 1)
    await conn.sendMessage(m.chat, {text: '🚀🚀 *تحديث الأنظمة...*', edit: key})
    
    await delay(1000 * 1)
    await conn.sendMessage(m.chat, {text: '🚀🚀🚀 *GOKU BLACK BOT MD ينطلق الآن!*', edit: key})
    
    await delay(1000 * 1)
    await conn.sendMessage(m.chat, {text: '✅ *تمت إعادة التشغيل بنجاح!* \n*انتظر ثوانٍ حتى يعود البوت للعمل.*', edit: key})

    // إرسال إشارة إعادة التشغيل للنظام
    process.exit(0) 
}

handler.help = ['restart']
handler.tags = ['owner']
// تعريب الأوامر
handler.command = ['restart', 'reiniciar', 'إعادة_تشغيل', 'رسترت']
handler.owner = true // حصري لـ DEMONIO فقط

export default handler

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
