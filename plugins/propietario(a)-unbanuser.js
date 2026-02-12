let handler = async (m, {conn, text, command, usedPrefix}) => {
    // تحديد الشخص المراد إلغاء حظره (عن طريق المنشن، الرد، أو الرقم)
    let who
    if (m.isGroup) who = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text ? (text.replace(/[^0-9]/g, '') + '@s.whatsapp.net') : false
    else who = m.chat

    if (!who) throw `*⚠️ يرجى منشن المستخدم أو الرد على رسالته لإلغاء حظره.*\n\n*مثال:*\n*${usedPrefix + command} @tag*`

    let users = global.db.data.users
    
    // التحقق مما إذا كان المستخدم محظوراً بالفعل
    if (!users[who] || !users[who].banned) {
        return conn.reply(m.chat, `*✨ هذا المستخدم ليس محظوراً في نظام GOKU BLACK BOT MD.*`, m)
    }

    // إلغاء الحظر في قاعدة البيانات
    users[who].banned = false

    let response = `*🤩 تمت العملية بنجاح!*
    
*👤 المستخدم:* @${who.split('@')[0]}
*✅ الحالة:* تم فك الحظر تماماً.
*⚡ ملاحظة:* يمكنه الآن استخدام جميع أوامر البوت مرة أخرى.`

    conn.reply(m.chat, response, m, { mentions: [who] })
}

handler.help = ['unbanuser']
handler.tags = ['owner']
// تعريب الأوامر لتناسب هوية البوت
handler.command = /^(unbanuser|فك_حظر_المستخدم|إلغاء_حظر)$/i
handler.group = true
handler.admin = true // متاح للمشرفين والمطور

export default handler
