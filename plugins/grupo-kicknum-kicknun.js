let handler = async (m, {conn, args, groupMetadata, participants, usedPrefix, command, isBotAdmin, isSuperAdmin}) => {
// التحقق من إدخال المقدمة (مثل 212 أو 966)
if (!args[0]) return m.reply(`*⚠️ تنبيه:* يجب عليك كتابة مقدمة الدولة المطلوبة.\n\n*مثال:* ${usedPrefix + command} 212`)
if (isNaN(args[0])) return m.reply(`*⚠️ خطأ:* المقدمة يجب أن تكون أرقاماً فقط.`)

let lol = args[0].replace(/[+]/g, '')
let ps = participants.map((u) => u.id).filter((v) => v !== conn.user.jid && v.startsWith(lol))
let bot = global.db.data.settings[conn.user.jid] || {}

// التحقق من وجود أعضاء بهذا الرمز
if (ps == '') return m.reply(`*📍 نتيجة:* لا يوجد أي عضو في هذه المجموعة يبدأ رقمه بـ +${lol}`)

let numeros = ps.map((v) => '➥ @' + v.replace(/@.+/, ''))
const delay = (time) => new Promise((res) => setTimeout(res, time))

switch (command) {
case 'listanum':
case 'قائمة_الارقام':
// عرض قائمة الأرقام فقط
conn.reply(m.chat, `📑 *قائمة الأعضاء بمقدمة الدولة +${lol}:*\n\n` + numeros.join`\n`, m, {mentions: ps})
break

case 'kicknum':
case 'طرد_المقدمة':
// تنفيذ الطرد الجماعي بناءً على المقدمة
if (!bot.restrict) return m.reply(`*⚠️ تنبيه:* ميزة التقييد (Restrict) معطلة. يجب على المالك تفعيلها.`)
if (!isBotAdmin) return m.reply(`*⚠️ خطأ:* يجب أن يكون البوت مشرفاً لتنفيذ عملية الطرد.`)

conn.reply(m.chat, `⏳ *بدء التنفيذ:* جاري استبعاد الأعضاء الذين تبدأ أرقامهم بـ +${lol}.\n_سيتم طرد عضو كل 10 ثوانٍ لضمان استقرار البوت._`, m)

let users = participants.map((u) => u.id).filter((v) => v !== conn.user.jid && v.startsWith(lol))

for (let user of users) {
// استثناء المالك والبوت والمشرفين الخارقين من الطرد التلقائي
if (user !== m.chat.split`-`[0] + '@s.whatsapp.net' && user !== global.conn.user.jid) {
await delay(2000)
await conn.groupParticipantsUpdate(m.chat, [user], 'remove')
await delay(10000) // تأخير لتجنب الحظر
}
}
m.reply(`✅ *انتهى:* تم تنظيف المجموعة من الأرقام المطلوبة.`)
break
}
}

handler.command = /^(listanum|kicknum|قائمة_الارقام|طرد_المقدمة)$/i
handler.group = true
handler.admin = true
handler.botAdmin = true

export default handler
