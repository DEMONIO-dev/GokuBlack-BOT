async function handler(m, {usedPrefix, command}) {
command = command.toLowerCase()
this.anonymous = this.anonymous ? this.anonymous : {}

switch (command) {
// أوامر الخروج أو الانتقال لشخص آخر
case 'next':
case 'تخطى':
case 'leave':
case 'غادر': {
let room = Object.values(this.anonymous).find((room) => room.check(m.sender))
if (!room) return this.sendMessage(m.chat, {text: `*⚠️ أنت لست في دردشة مجهولة حالياً.*\nاستخدم الأمر *${usedPrefix}start* للبدء.`}, {quoted: m})

m.reply(`*❌ لقد غادرت الدردشة المجهولة.*`)
let other = room.other(m.sender)
if (other) await this.sendMessage(other, {text: `*⚠️ لقد قطع الطرف الآخر الاتصال..*`}, {quoted: m})

delete this.anonymous[room.id]
if (command === 'leave' || command === 'غادر') break
}

// أوامر بدء الدردشة
case 'start':
case 'ابدأ': {
if (Object.values(this.anonymous).find((room) => room.check(m.sender)))
return this.sendMessage(m.chat, {text: `*⚠️ أنت بالفعل في دردشة مجهولة!*`}, {quoted: m})

let room = Object.values(this.anonymous).find((room) => room.state === 'WAITING' && !room.check(m.sender))
if (room) {
await this.sendMessage(room.a, {text: `*✅ تم العثور على شريك! أنت الآن متصل الآن.*\n\nاستخدم *${usedPrefix}next* للتغيير أو *${usedPrefix}leave* للمغادرة.`}, {quoted: m})

room.b = m.sender
room.state = 'CHATTING'
await this.sendMessage(m.chat, {text: `*✅ تم العثور على شريك! أنت الآن متصل الآن.*\n\nاستخدم *${usedPrefix}next* للتغيير أو *${usedPrefix}leave* للمغادرة.`}, {quoted: m})
} else {
let id = +new Date()
this.anonymous[id] = {
id,
a: m.sender,
b: '',
state: 'WAITING',
check: function (who = '') {
return [this.a, this.b].includes(who)
},
other: function (who = '') {
return who === this.a ? this.b : who === this.b ? this.a : ''
}
}
await this.sendMessage(m.chat, {text: `*⏳ جاري البحث عن شريك مجهول... يرجى الانتظار.*`}, {quoted: m})
}
break
}
}
}

handler.help = ['start', 'leave', 'next']
handler.tags = ['anonymous']
// تعديل الأوامر لتعمل بالعربية والإنجليزية
handler.command = ['start', 'leave', 'next', 'ابدأ', 'غادر', 'تخطى']
handler.private = true

export default handler
