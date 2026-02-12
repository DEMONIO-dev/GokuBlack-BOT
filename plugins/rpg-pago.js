import fetch from 'node-fetch'

let handler = async (m, {isPrems, conn}) => {
let fkontak = {
key: {participants: '0@s.whatsapp.net', remoteJid: 'status@broadcast', fromMe: false, id: 'Halo'},
message: {
contactMessage: {
vcard: `BEGIN:VCARD\nVERSION:3.0\nN:Sy;Bot;;;\nFN:y\nitem1.TEL;waid=${m.sender.split('@')[0]}:${m.sender.split('@')[0]}\nitem1.X-ABLabel:Ponsel\nEND:VCARD`
}
},
participant: '0@s.whatsapp.net'
}

let users = m.sender.split`@`[0]
// التحقق من صلاحية المستخدم (الأرقام المسموح لها)
if (
users == 573136855110 ||
users == 584121083781 ||
users == 50689823726 ||
users == 51914725037 ||
users == 525626976877 ||
users == 5491173694367 ||
users == 527751211863 ||
users == 51992865231
) {
let grupos = [nna, nn, nnn, nnnt]
let gata = [img5, img6, img7, img8, img9]
let enlace = {
contextInfo: {
externalAdReply: {
title: 'GOKU BLACK BOT MD 🐈',
body: 'دعم المطور',
sourceUrl: grupos.getRandom(),
thumbnail: await (await fetch(gata.getRandom())).buffer()
}
}
}

let user = global.db.data.users[m.sender]
let premium = user.premium

// حساب الموارد العشوائية
let limit = `${pickRandom([15, 23, 29, 36, 42, 50, 59, 65, 70, 83])}` * 1
let limitpremium = `${pickRandom([45, 59, 70, 88, 100, 120, 135, 143, 149, 150])}` * 1

let emas = `${pickRandom([5, 8, 12, 16, 19, 22, 25, 27, 29, 30])}` * 1
let emaspremium = `${pickRandom([14, 16, 18, 22, 27, 29, 33, 36, 38, 40])}` * 1

let joincount = `${pickRandom([5, 9, 15, 16, 25, 28, 30])}` * 1
let joincountpremium = `${pickRandom([12, 19, 25, 34, 44, 50])}` * 1

let eleksirb = `${pickRandom([20, 30, 39, 50, 55, 59, 60])}` * 1
let eleksirbpremium = `${pickRandom([35, 55, 80, 120, 150, 170])}` * 1

let gold = `${pickRandom([4, 7, 9, 14, 18])}` * 1
let goldpremium = `${pickRandom([9, 18, 26, 38, 45])}` * 1

let berlian = `${pickRandom([5, 7, 9, 11, 15, 19, 26, 28, 29, 30])}` * 1
let berlianpremium = `${pickRandom([16, 22, 31, 39, 42, 53, 65, 67, 69, 70])}` * 1

let kardus = `${pickRandom([5, 8, 10, 17, 25, 39, 46, 48, 49, 50])}` * 1
let karduspremium = `${pickRandom([17, 30, 49, 55, 58, 59, 73, 79, 81, 89])}` * 1

let pet = `${pickRandom([4, 4, 4, 6, 6, 7, 7, 2, 2, 2])}` * 1
let petpremium = `${pickRandom([7, 7, 7, 12, 12, 12, 18, 18, 18, 20])}` * 1

let gardenboxs = `${pickRandom([3, 3, 3, 3, 4, 4, 2, 2, 2, 5])}` * 1
let gardenboxspremium = `${pickRandom([6, 6, 8, 8, 10, 10, 12, 12, 12, 15])}` * 1

let legendary = `${pickRandom([2, 2, 2, 2, 2, 3, 3, 4, 4, 4])}` * 1
let legendarypremium = `${pickRandom([4, 4, 4, 6, 6, 6, 7, 7, 9, 10])}` * 1

const recompensas = {
limit: premium ? limitpremium : limit,
emas: premium ? emaspremium : emas,
joincount: premium ? joincountpremium : joincount,
eleksirb: premium ? eleksirbpremium : eleksirb,
gold: premium ? goldpremium : gold,
berlian: premium ? berlianpremium : berlian,
kardus: premium ? karduspremium : kardus,
pet: premium ? petpremium : pet,
gardenboxs: premium ? gardenboxspremium : gardenboxs,
mythic: premium ? legendarypremium : legendary
}

let time = user.lastpago + 432000000 // 5 أيام
if (new Date() - user.lastpago < 432000000)
return await conn.reply(
m.chat,
`*💰 موعد دفعك القادم هو في...*\n\nعُد مجدداً بعد:\n${clockString(time - new Date() * 1)}`,
m
)

let texto = ''
for (let reward of Object.keys(recompensas)) {
if (!(reward in user)) continue
user[reward] += recompensas[reward]
texto += `*┃ ⇢ +${recompensas[reward]}* ${global.rpgshop.emoticon(reward)}\n`
}

let text = `
╭━━💰━💰━💰━━⬣
┃ ✅ *تم تفويض الدفع*
┃ ✅ *تمت عملية التحويل*
╰━━💰━💰━💰━━⬣`

await conn.reply(m.chat, `${text}\n\n${texto}\n\n🎟️ المميز ⇢ ${premium ? '✅' : '❌'}\n*GOKU BLACK BOT MD*`, m, enlace)

user.lastpago = new Date() * 1
} else {
m.reply('```عذراً، ليس لديك الصلاحية لاستخدام هذا الأمر البرمجي.```')
}
}

handler.help = ['pgg']
handler.tags = ['premium']
handler.command = ['pgg', 'دفع', 'راتب']
handler.level = 10

export default handler

function pickRandom(list) {
return list[Math.floor(Math.random() * list.length)]
}

function clockString(ms) {
let ye = isNaN(ms) ? '--' : Math.floor(ms / 31104000000) % 10
let mo = isNaN(ms) ? '--' : Math.floor(ms / 2592000000) % 12
let d = isNaN(ms) ? '--' : Math.floor(ms / 86400000) % 30
let h = isNaN(ms) ? '--' : Math.floor(ms / 3600000) % 24
let m = isNaN(ms) ? '--' : Math.floor(ms / 60000) % 60
let s = isNaN(ms) ? '--' : Math.floor(ms / 1000) % 60
return [
'┃ 🗓️ سنوات: ', ye, '\n',
'┃ ⛅ شهور: ', mo, '\n',
'┃ ☀️ أيام: ', d, '\n',
'┃ ⏰ ساعات: ', h, '\n',
'┃ 🕐 دقائق: ', m, '\n',
'┃ ⏱️ ثواني: ', s
].map((v) => v.toString().padStart(2, 0)).join('')
}
