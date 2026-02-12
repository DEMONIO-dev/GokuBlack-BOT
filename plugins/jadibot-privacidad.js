let handler = async (m, {conn, usedPrefix, text, isBotAdmin}) => {
    // التحقق من أن المرسل هو بوت فرعي نشط
    const isBot = global.conns.some((bot) => bot.user.jid === m.sender)
    if (!isBot) return m.reply('⚠️ *هذا الأمر مخصص فقط لمستخدمي البوتات الفرعية (Sub-Bots).*')

    const bot = global.conns.find((bot) => bot.user.jid === m.sender)
    if (!bot) return m.reply('⚠️ *لم يتم التعرف على البوت الفرعي الخاص بك.*')

    const botConfig = global.db.data.users[bot.user.jid] || {}
    const [option, value] = text.split(' ')

    if (!option || !value)
        return m.reply(
            `⚠️ *طريقة الاستخدام:* \n*${usedPrefix}setconfig <الخيار> <القيمة>*\n\n` +
            `*الخيارات المتاحة:* \n` +
            `- *privacy*: 1 (إخفاء المنشن) / 0 (إظهار المنشن)\n` +
            `- *prestar*: 1 (تفعيل الإضافة للمجموعات) / 0 (تعطيل الإضافة)`
        )

    if (option === 'privacy') {
        if (value === '1') {
            botConfig.privacy = true
            await conn.sendMessage(m.chat, {text: '✅ *تم تفعيل الخصوصية (منشن مخفي).*\n> لن يظهر رقمك في قائمة البوتات النشطة.'}, {quoted: m})
        } else if (value === '0') {
            botConfig.privacy = false
            await conn.sendMessage(m.chat, {text: '✅ *تم تعطيل الخصوصية (منشن ظاهر).*\n> سيظهر رقمك الآن في قائمة البوتات النشطة.'}, {quoted: m})
        } else {
            await conn.sendMessage(m.chat, {text: '⚠️ *قيمة غير صالحة.* استخدم: *1* للتفعيل أو *0* للتعطيل.'}, {quoted: m})
        }
    } else if (option === 'prestar') {
        if (value === '1') {
            botConfig.prestar = true
            await conn.sendMessage(m.chat, {text: '✅ *تم تفعيل ميزة الإعارة.*\n> يمكن الآن للمستخدمين إضافة بوتك للمجموعات.'}, {quoted: m})
        } else if (value === '0') {
            botConfig.prestar = false
            await conn.sendMessage(m.chat, {text: '✅ *تم تعطيل ميزة الإعارة.*\n> لا يمكن للمستخدمين إضافة بوتك للمجموعات حالياً.'}, {quoted: m})
        } else {
            await conn.sendMessage(m.chat, {text: '⚠️ *قيمة غير صالحة.* استخدم: *1* للتفعيل أو *0* للتعطيل.'}, {quoted: m})
        }
    }

    // حفظ الإعدادات في قاعدة البيانات
    global.db.data.users[bot.user.jid] = botConfig
}

handler.help = ['setconfig']
handler.tags = ['jadibot']
// أوامر التشغيل بالعربية: اعدادات_البوت، setconfig
handler.command = /^(setconfig|اعدادات_البوت|إعدادات_البوت)$/i
handler.register = true

export default handler
