let handler = async (m, {conn, args, text, usedPrefix, command}) => {
let who
if (m.isGroup) who = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text
else who = m.chat

let user = global.db.data.users[who]

// التحقق من قيود المالك
if (!global.db.data.settings[conn.user.jid].restrict)
return conn.reply(m.chat, `⚠️ *أمر محظور:* لا يمكن استخدام الاستدعاء إلا بإذن من مالك البوت.`, m)

// التحقق من الرقم
if (!text) throw `🌑 *خطأ في الاستدعاء:*\nيجب عليك كتابة الرقم الذي تريد ضمه لجيش الجحيم.\n\n*مثال:* ${usedPrefix + command} 9665555555`

if (text.includes('+')) throw `🌑 *تنبيه:* اكتب الرقم مباشرة بدون علامة (+) يا ضعيف.`

try {
let group = m.chat
let link = 'https://chat.whatsapp.com/' + (await conn.groupInviteCode(group))

// إرسال الدعوة للشخص في الخاص بأسلوب فخم
await conn.reply(text + '@s.whatsapp.net', `🔥 *دعوة من إمبراطور الجحيم (GOKU BLACK BOT MD)* 🔥\n\nلقد تم استدعاؤك للانضمام إلى ساحة المعركة في هذا الجروب:\n${link}\n\n*ملاحظة:* الرفض ليس خياراً حكيماً..`, m)

// الرد في الجروب
m.reply(`✅ *تم إرسال الاستدعاء:* لقد أرسل غوكو بلاك دعوة الجحيم إلى الرقم المحدد بنجاح.`)

} catch (e) {
m.reply(`❌ *فشل الاستدعاء:* يبدو أن قوى الشخص المستهدف قوية جداً أو أن رقمه غير صحيح.`)
}
}

handler.help = ['add', '+'].map((v) => v + ' número')
handler.tags = ['group']
handler.command = /^(add|agregar|invitar|invite|añadir|اضف|أضف|استدعاء|\+)$/i
handler.group = true
handler.admin = true
handler.botAdmin = true
handler.fail = null

export default handler
