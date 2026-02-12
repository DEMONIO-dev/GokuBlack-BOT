let handler = async (m, {conn, text, usedPrefix, command}) => {
    const settings = global.db.data.settings[conn.user.jid] || {}
    // ضبط البريفكس الافتراضي في حال عدم وجود إعدادات سابقة
    if (!('prefix' in settings)) settings.prefix = opts['prefix'] || '*/i!#$%+£¢€¥^°=¶∆×÷π√✓©®&.\\-.@' 
    const currentPrefix = settings.prefix || 'بدون رمز (مباشر)'

    if (!text) throw `*⚠️ طريقة الاستخدام:*\n\n*• إضافة/تغيير:* ${usedPrefix + command} [الرموز]\n*• بدون رموز:* ${usedPrefix + command} none\n*• حذف رمز محدد:* ${usedPrefix + command} del [الرمز]\n\n*مثال:* ${usedPrefix + command} #!\n\n*الرموز الحالية:* [ ${currentPrefix} ]`
    
    const args = text.trim().split(' ')
    const action = args[0].toLowerCase()

    if (action === 'none') {
        if (!settings.prefix) return m.reply(`*✨ البوت بالفعل يعمل بدون رموز.*`)
        settings.prefix = null
        global.db.data.settings[conn.user.jid] = settings
        await m.reply(`*✅ تم حذف جميع الرموز. البوت الآن يستجيب للأوامر مباشرة بدون أي بريفكس.*`)
        
    } else if (action === 'del') {
        const prefixToDelete = args[1]
        if (!prefixToDelete) throw `*⚠️ يرجى تحديد الرمز المراد حذفه. مثال:* ${usedPrefix + command} del /`
        
        if (!settings.prefix) return m.reply(`*🥺 لا توجد رموز مهيئة لحذفها.*`)
        if (!settings.prefix.includes(prefixToDelete)) return m.reply(`*❌ الرمز [ ${prefixToDelete} ] غير موجود في القائمة الحالية.*`)
        
        settings.prefix = settings.prefix.replace(prefixToDelete, '')
        if (settings.prefix === '') settings.prefix = null
        global.db.data.settings[conn.user.jid] = settings
        const updatedPrefix = settings.prefix || 'بدون رمز (مباشر)'
        await m.reply(`*🗑️ تم حذف الرمز [ ${prefixToDelete} ] بنجاح.*\n\n*الرموز الحالية الآن:* [ ${updatedPrefix} ]`)
        
    } else {
        const newPrefix = text
        if (settings.prefix === newPrefix) return m.reply(`*✨ الرموز [ ${newPrefix} ] هي المفعلة بالفعل.*`)
        
        settings.prefix = newPrefix
        global.db.data.settings[conn.user.jid] = settings
        await m.reply(`*✅ تم ضبط رموز البوت بنجاح إلى:* [ ${newPrefix} ]`)
    }
}

handler.help = ['setprefix']
handler.tags = ['owner']
// تعريب الأوامر
handler.command = /^(setprefix|البريفكس|الرمز)$/i
handler.owner = true // حصري لـ DEMONIO فقط

export default handler
