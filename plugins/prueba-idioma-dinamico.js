let handler = async (m, { conn, text, command, args, usedPrefix }) => {
    // تحديد اللغة الافتراضية للبوت
    let language = 'ar' // تم التغيير للعربية لتناسب GOKU BLACK BOT MD
    
    // إرسال رد يؤكد نجاح الاختبار مع منشن
    let message = `*⚡ اختبار الأنظمة | GOKU BLACK BOT MD*\n\n*✅ الحالة:* البوت يعمل بكفاءة.\n*🌐 اللغة الحالية:* ${language === 'ar' ? 'العربية' : 'إسبانية'}\n*👑 المطور:* DEMONIO`
    
    await m.reply(message)
}

handler.help = ['prueba39']
handler.tags = ['owner']
// تعريب الأوامر
handler.command = /^(prueba39|اختبار39|فحص_اللغة)$/i
handler.owner = true // خاص بك فقط

export default handler
