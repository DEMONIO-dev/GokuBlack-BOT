let areJidsSameUser = (await import(global.baileys)).default

let handler = async (m, {conn, text, participants, args, command}) => {
let member = participants.map((u) => u.id)
let sum = text ? parseInt(text) : member.length
let total = 0
let sider = []

// فحص الأعضاء غير المتفاعلين
for (let i = 0; i < sum; i++) {
let user = member[i]
let userData = global.db.data.users[user] || {}
if ((typeof userData.mensaje === 'undefined' || userData.mensaje[m.chat] === 0) && !participants[i].isAdmin && !participants[i].isSuperAdmin) {
if (userData.whitelist !== true) {
total++
sider.push(user)
}
}
}

const delay = (time) => new Promise((res) => setTimeout(res, time))

switch (command) {
case 'fantasmas':
case 'الاصنام':
case 'الأصنام':
if (total == 0) return conn.reply(m.chat, `✨ *تقرير الجحيم:* هذا الجروب نشط بالكامل، لا توجد أرواح خاملة هنا!`, m)
m.reply(
`🔍 *رادار غوكو بلاك للأرواح الخاملة* 🔍\n\n🏰 *المجموعة:* ${await conn.getName(m.chat)}\n👥 *إجمالي الفانين:* ${sum}\n👻 *الأصنام المكتشفة:* ${total}\n\n*[ 📑 قائمة المحكوم عليهم ]*\n${sider.map((v) => '  ⚠️ @' + v.replace(/@.+/, '')).join('\n')}\n\n*ملاحظة:* التطهير قادم لمن لا يثبت وجوده..`,
null,
{mentions: sider}
)
break

case 'kickfantasmas':
case 'تطهير_الاصنام':
if (total == 0) return conn.reply(m.chat, `✨ لا يوجد أصنام لتطهيرهم، المكان نقي بالفعل.`, m)
await m.reply(
`💀 *بدء عملية التطهير الشامل* 💀\n\nسيتم الآن محو ${total} روح خاملة من هذا العالم.\n\n*[ 🗑️ جاري الإبادة ]*\n${sider.map((v) => '@' + v.replace(/@.+/, '')).join('\n')}\n\n*سيبدأ التنفيذ بعد 20 ثانية، الإبادة تتم ببطء لضمان التطهير التام.*`,
null,
{mentions: sider}
)

await delay(20000)
let chat = global.db.data.chats[m.chat]
chat.welcome = false // تعطيل الترحيب مؤقتاً لتجنب الإزعاج أثناء الطرد
try {
for (let user of sider) {
// التأكد من عدم طرد البوت نفسه أو المشرفين
if (user.endsWith('@s.whatsapp.net') && !areJidsSameUser(user, conn.user.id)) {
await conn.groupParticipantsUpdate(m.chat, [user], 'remove')
await delay(10000) // تأخير 10 ثوانٍ بين كل عملية طرد لتجنب حظر البوت
}
}
} finally {
chat.welcome = true
m.reply(`✅ *انتهى التطهير:* تم تنظيف المجموعة من الأصنام بنجاح.`)
}
break
}
}

handler.command = /^(fantasmas|kickfantasmas|الاصنام|الأصنام|تطهير_الاصنام)$/i
handler.group = true
handler.botAdmin = true
handler.admin = true
handler.register = true

export default handler
