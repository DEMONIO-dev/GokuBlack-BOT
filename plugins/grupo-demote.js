let handler = async (m, {conn, usedPrefix, text, command}) => {
let number

// استخراج الرقم سواء من المنشن أو الكتابة أو الرد
if (isNaN(text) && !text.match(/@/g)) {
} else if (isNaN(text)) {
    number = text.split`@`[1]
} else if (!isNaN(text)) {
    number = text
}

// التحقق من الاستهداف
if (!text && !m.quoted) return m.reply(`🌑 *حكم من غوكو بلاك:*\nمن هو القائد الذي تجرأ على التقصير ليتم تجريده من رتبته؟\nاستخدم: \`${usedPrefix + command} @منشن\` أو قم بالرد على رسالته.`)

if (number && (number.length > 13 || (number.length < 11 && number.length > 0))) return m.reply(`❌ *خطأ:* هذا الرقم ليس من سكان الأرض الصالحين (الرقم غير صحيح).`)

try {
let user
if (text) {
    user = number + '@s.whatsapp.net'
} else if (m.quoted && m.quoted.sender) {
    user = m.quoted.sender
} else if (m.mentionedJid) {
    user = number + '@s.whatsapp.net'
}

if (!user) return m.reply(`🌑 فشل تحديد الهدف.. لقد نجا من العقاب هذه المرة.`)

// تنفيذ التنزيل
await conn.groupParticipantsUpdate(m.chat, [user], 'demote')
conn.reply(m.chat, `📉 *سقوط طاغية:*\nلقد سلب **GOKU BLACK BOT MD** السلطة من @${user.split`@`[0]}.. عُد إلى صفوف الفانين الضعفاء.`, m, { mentions: [user] })

} catch (e) {
    console.log(e)
    m.reply('❌ فشل تجريد الرتبة، قد يكون الشخص مالك الجروب أو البوت ليس مشرفاً.')
}
}

handler.command = /^(demote|تنزيل|تجريد|quitarpoder|quitaradmin)$/i
handler.group = true
handler.admin = true
handler.botAdmin = true

export default handler
