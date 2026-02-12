let handler = async (m, {conn, text, command, usedPrefix}) => {
    let who
    // تحديد المستخدم سواء بالمنشن أو الرد أو كتابة الرقم
    if (m.isGroup) who = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text ? (text.replace(/[^0-9]/g, '') + '@s.whatsapp.net') : false
    else who = m.chat

    if (!who) throw `*⚠️ يرجى منشن المستخدم أو الرد على رسالته لإزالته من قائمة الـ VIP.*\n\n*مثال:*\n${usedPrefix + command} @tag`

    // التحقق مما إذا كان المستخدم موجوداً أصلاً في قائمة البريميوم
    if (!global.prems.includes(who.split`@`[0])) throw `*🥺 هذا المستخدم ليس VIP بالأصل في GOKU BLACK BOT MD.*`

    // إيجاد موقعه في المصفوفة وحذفه
    let index = global.prems.findIndex((v) => v.replace(/[^0-9]/g, '') === who.replace(/[^0-9]/g, ''))
    global.prems.splice(index, 1)

    let response = `*✅ تمت العملية بنجاح!*\n\n*👤 المستخدم:* @${who.split`@`[0]}\n*💢 الحالة:* لم يعد VIP 😰\n*📢 تنبيه:* ستعود القيود والحدود (Limits) للعمل على حسابه الآن.`

    conn.reply(m.chat, response, m, {
        contextInfo: {
            mentionedJid: [who]
        }
    })
}

handler.help = ['delprem <@user>']
handler.tags = ['owner']
// تعريب الأوامر
handler.command = /^(إزالة_بريميوم|حذف_في_اي_بي|remove|-|del)prem$/i
handler.group = true
handler.owner = true // أنت فقط (DEMONIO) من يتحكم في رتب الـ VIP

export default handler
