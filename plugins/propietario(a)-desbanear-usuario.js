let handler = async (m, {conn, text, usedPrefix, command}) => {
    let who
    // تحديد المستخدم سواء بالمنشن أو الرد أو كتابة الرقم
    if (m.isGroup) who = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text ? (text.replace(/[^0-9]/g, '') + '@s.whatsapp.net') : false
    else who = m.chat

    if (!who) return conn.reply(m.chat, `*⚠️ يرجى منشن المستخدم، أو الرد على رسالته، أو كتابة رقمه لفك الحظر عنه.*\n\n*مثال:*\n${usedPrefix + command} @tag`, m)

    let user = global.db.data.users[who]
    let number = who.split('@')[0]

    try {
        // التأكد من وجود المستخدم في قاعدة البيانات ومن أنه محظور فعلاً
        if (!user) return conn.reply(m.chat, `*🥺 هذا المستخدم غير مسجل في قاعدة بيانات GOKU BLACK BOT MD.*`, m)
        if (!user.banned) return conn.reply(m.chat, `*✨ المستخدم @${number} ليس محظوراً بالفعل.*`, m, { mentions: [who] })

        // فك الحظر
        user.banned = false
        
        let response = `*✅ تمت العملية بنجاح!*
        
*👤 المستخدم:* @${number}
*🔓 الحالة:* تم فك الحظر عنه بنجاح.
*📢 إشعار:* يمكنه الآن استخدام أوامر البوت مرة أخرى.`

        await conn.reply(m.chat, response, m, { mentions: [who] })

    } catch (e) {
        console.error(e)
        m.reply(`*❌ حدث خطأ أثناء محاولة فك الحظر عن المستخدم.*`)
    }
}

handler.help = ['unbanuser']
handler.tags = ['owner']
// تعريب الأوامر
handler.command = /^(desbanear|unbanuser|فك_حظر|الغاء_الحظر)$/i
handler.owner = true // خاص بـ DEMONIO فقط

export default handler
