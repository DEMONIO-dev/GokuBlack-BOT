let handler = async (m, { conn, text, usedPrefix, command }) => {
    let who
    // تحديد المستخدم المستهدف (منشن، رد، أو كتابة الرقم)
    if (m.isGroup) who = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text ? (text.replace(/[^0-9]/g, '') + '@s.whatsapp.net') : false
    else who = m.chat

    if (!who) return conn.reply(m.chat, `*⚠️ يرجى منشن المستخدم أو الرد على رسالته لحظر المستخدم.*\n\n*مثال:* _${usedPrefix + command} @tag_`, m)

    let user = global.db.data.users[who]
    let bot = conn.user.jid.split`@`[0]
    let number = who.split('@')[0]

    // 1. حماية: منع حظر البوت لنفسه
    if (who === conn.user.jid) return conn.reply(m.chat, `*❌ لا يمكنني حظر نفسي (البوت).*`, m)

    // 2. حماية: منع حظر المطور (أنت) أو المطورين المسجلين
    const isOwner = [conn.user.jid.split`@`[0], ...global.owner.map(v => v.replace(/[^0-9]/g, ''))].some(v => v === number)
    if (isOwner) return conn.reply(m.chat, `*❌ خطأ صريح:* لا يمكن حظر المطور (Owner).`, m)

    // 3. تنفيذ الحظر
    if (!user) global.db.data.users[who] = { banned: false } // تأكد من وجود المستخدم في قاعدة البيانات
    if (user.banned) return conn.reply(m.chat, `*⚠️ المستخدم @${number} محظور بالفعل.*`, m, { mentions: [who] })

    user.banned = true
    
    await conn.reply(m.chat, `*✅ تم حظر المستخدم @${number} بنجاح.*\n*لن يتمكن من استخدام أوامر GOKU BLACK BOT MD بعد الآن.*`, m, { mentions: [who] })
}

handler.help = ['banuser']
handler.tags = ['owner']
handler.command = /^banuser$/i
handler.owner = true // خاص بـ DEMONIO فقط

export default handler
