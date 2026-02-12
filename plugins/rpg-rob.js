let ro = 3000
let handler = async (m, {conn, usedPrefix, command}) => {
let time = global.db.data.users[m.sender].lastrob + 7200000 // انتظار ساعتين
if (new Date() - global.db.data.users[m.sender].lastrob < 7200000) throw `*⏱️ مهلاً أيها اللص! انتظر ${msToTime(time - new Date())} لتتمكن من السرقة مجدداً*`

let who
if (m.isGroup) who = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : false
else who = m.chat

if (!who) throw `*⚠️ منشن الشخص الذي تريد سرقته!*`
if (!(who in global.db.data.users)) throw `*❌ هذا المستخدم ليس مسجلاً في قاعدة بياناتي.*`

let users = global.db.data.users[who]
let rob = Math.floor(Math.random() * ro)

if (users.exp < rob) return m.reply(`*😿 المسكين @${who.split`@`[0]} يمتلك أقل من ${ro} خبرة، لا تسرق الفقراء يا ظالم :v*`, null, {mentions: [who]})

// خصم وإضافة الخبرة والعملات
global.db.data.users[m.sender].exp += rob
global.db.data.users[who].exp -= rob
global.db.data.users[m.sender].money += rob
global.db.data.users[who].money -= rob

m.reply(`*✧ تمت السرقة بنجاح! سرقت ${rob} XP وعملات من @${who.split`@`[0]} 🥷*`, null, {mentions: [who]})
global.db.data.users[m.sender].lastrob = new Date() * 1
}

handler.help = ['rob']
handler.tags = ['econ']
handler.command = ['سرقة', 'اسرق', 'robar', 'rob']
handler.group = true
handler.register = true

export default handler

function msToTime(duration) {
var seconds = Math.floor((duration / 1000) % 60),
minutes = Math.floor((duration / (1000 * 60)) % 60),
hours = Math.floor((duration / (1000 * 60 * 60)) % 24)

hours = hours < 10 ? '0' + hours : hours
minutes = minutes < 10 ? '0' + minutes : minutes
seconds = seconds < 10 ? '0' + seconds : seconds

return hours + ' ساعة و ' + minutes + ' دقيقة'
}
