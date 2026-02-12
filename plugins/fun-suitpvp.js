let handler = (m) => m
handler.before = async function (m) {
let pp = 'https://telegra.ph/file/c7924bf0e0d839290cc51.jpg' // صورة غوكو بلاك
this.suit = this.suit ? this.suit : {}
if (db.data.users[m.sender].suit < 0) db.data.users[m.sender].suit = 0
let room = Object.values(this.suit).find((room) => room.id && room.status && [room.p, room.p2].includes(m.sender))

if (room) {
let win = ''
let tie = false
if (
m.sender == room.p2 &&
/^(موافق|قبول|accept|ok|Aceptar|aceptar)/i.test(m.text) &&
m.isGroup &&
room.status == 'wait'
) {
if (/^(رفض|rechazar|no|cancel)/i.test(m.text)) {
let textno = `🌑 *غوكو بلاك يخبرك:* @${room.p2.split`@`[0]} رفض المواجهة.. لقد نجا من الجحيم هذه المرة.`
m.reply(textno, null, {mentions: this.parseMention(textno)})
delete this.suit[room.id]
return !0
}
room.status = 'play'
room.asal = m.chat
clearTimeout(room.waktu)
let textplay = `⚔️ *بدأ تحدي الجحيم!* ⚔️\n\nلقد أرسل إمبراطور الجحيم الخيارات إلى الخاص لـ @${room.p.split`@`[0]} و @${room.p2.split`@`[0]}\n\n*اذهبوا إلى الخاص واختاروا سلاحكم الآن!*`
m.reply(textplay, m.chat, {mentions: this.parseMention(textplay)})

let msgChoice = `🔥 *تحدي غوكو بلاك* 🔥\n\nاختر سلاحك للتخلص من خصمك:\n\n👊 *حجر*\n✋ *ورقة*\n✌️ *مقص*\n\n*قم بكتابة الخيار الذي تريده هنا في الخاص*`

if (!room.pilih) this.sendMessage(room.p, {text: msgChoice}, {quoted: m})
if (!room.pilih2) this.sendMessage(room.p2, {text: msgChoice}, {quoted: m})

room.waktu_milih = setTimeout(() => {
let iniciativa = `⏳ *انتهى الوقت!* لم يتجرأ أحد على البدء، تم إلغاء نزال الجحيم.`
if (!room.pilih && !room.pilih2) this.sendMessage(m.chat, {text: iniciativa}, {quoted: m})
else if (!room.pilih || !room.pilih2) {
win = !room.pilih ? room.p2 : room.p
let textnull = `💀 *انسحاب:* @${(room.pilih ? room.p2 : room.p).split`@`[0]} تردد في الاختيار، النصر لـ @${(room.pilih ? room.p : room.p2).split`@`[0]}!`
this.sendMessage(m.chat, {text: textnull}, {quoted: m}, {mentions: this.parseMention(textnull)})
db.data.users[win].exp += room.poin
}
delete this.suit[room.id]
return !0
}, room.timeout)
}

let jwb = m.sender == room.p
let jwb2 = m.sender == room.p2
let g = /مقص/i
let b = /حجر/i
let k = /ورقة/i
let reg = /^(مقص|حجر|ورقة)/i

if (jwb && reg.test(m.text) && !room.pilih && !m.isGroup) {
room.pilih = reg.exec(m.text.toLowerCase())[0]
room.text = m.text
m.reply(`✅ *تم اختيار سلاحك:* ${m.text}\nعد الآن إلى المجموعة وانتظر مصير خصمك.`)
if (!room.pilih2) this.reply(room.p2, `💀 *خصمك اختار سلاحه!* حان دورك الآن لتواجه مصيرك.`, m)
}
if (jwb2 && reg.test(m.text) && !room.pilih2 && !m.isGroup) {
room.pilih2 = reg.exec(m.text.toLowerCase())[0]
room.text2 = m.text
m.reply(`✅ *تم اختيار سلاحك:* ${m.text}\nعد الآن إلى المجموعة لرؤية النتائج.`)
if (!room.pilih) this.reply(room.p, `💀 *خصمك اختار سلاحه!* حان دورك الآن لتواجه مصيرك.`, m)
}

let stage = room.pilih
let stage2 = room.pilih2
if (room.pilih && room.pilih2) {
clearTimeout(room.waktu_milih)
if (b.test(stage) && g.test(stage2)) win = room.p
else if (b.test(stage) && k.test(stage2)) win = room.p2
else if (g.test(stage) && k.test(stage2)) win = room.p
else if (g.test(stage) && b.test(stage2)) win = room.p2
else if (k.test(stage) && b.test(stage2)) win = room.p
else if (k.test(stage) && g.test(stage2)) win = room.p2
else if (stage == stage2) tie = true

this.reply(
room.asal,
`🔥 *نتائج نزال الجحيم* 🔥\n\n${tie ? '🥴 *تعادل!* استعدوا للجولة القادمة.' : ''}\n👤 *@${room.p.split`@`[0]}* اختار: (${room.text}) ${tie ? '' : room.p == win ? '← *المنتصر 🏆*' : '← *المسحوق 💀*'}\n👤 *@${room.p2.split`@`[0]}* اختار: (${room.text2}) ${tie ? '' : room.p2 == win ? '← *المنتصر 🏆*' : '← *المسحوق 💀*'}\n\n*الجوائز:* ${room.poin} XP`.trim(),
m,
{mentions: [room.p, room.p2]}
)
if (!tie) {
db.data.users[win].exp += room.poin
db.data.users[win == room.p ? room.p2 : room.p].exp -= room.poin_lose
}
delete this.suit[room.id]
}
}
return !0
}
handler.exp = 0
export default handler
