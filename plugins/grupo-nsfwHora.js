const handler = async (m, {conn, usedPrefix, command}) => {
    const args = m.text.split(' ').slice(1)
    
    // التحقق من إدخال الوقت
    if (args.length < 2) {
        return m.reply(`*⚠️ تنبيه:* يرجى إدخال وقت البداية والنهاية بتنسيق 24 ساعة.\n\n*مثال:* ${usedPrefix + command} 23:00 - 06:00`)
    }

    let inicio, fin
    const regex1 = /^(\d{2}:\d{2})\s*-\s*(\d{2}:\d{2})$/
    const regex2 = /^(\d{2}:\d{2})\s*إلى\s*(\d{2}:\d{2})$/
    const regex3 = /^(\d{2}:\d{2})\s*,\s*(\d{2}:\d{2})$/
    
    let match
    let textArgs = args.join(' ')

    if ((match = textArgs.match(regex1))) {
        inicio = match[1]
        fin = match[2]
    } else if ((match = textArgs.match(regex2))) {
        inicio = match[1]
        fin = match[2]
    } else if ((match = textArgs.match(regex3))) {
        inicio = match[1]
        fin = match[2]
    } else {
        return m.reply(`*❌ تنسيق غير صحيح:*\nاستخدم التنسيقات التالية:\n1. 23:00 - 06:00\n2. 23:00 , 06:00`)
    }

    // حفظ البيانات في قاعدة بيانات الجروب
    global.db.data.chats[m.chat].horarioNsfw = {inicio, fin}
    
    return m.reply(`✅ *تم ضبط الجدول الزمني:*\nيبدأ من: *${inicio}*\nينتهي في: *${fin}*`)
}

handler.help = ['sethorario']
handler.tags = ['group']
// إضافة "وقت" و "جدول" كأوامر عربية
handler.command = /^(sethorario|nwfshorario|وقت|جدول)$/i
handler.admin = true
handler.group = true

export default handler
