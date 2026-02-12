const xpperlimit = 300
import fetch from 'node-fetch'

let handler = async (m, {command, conn, usedPrefix, args}) => {
let user = global.db.data.users[m.sender]
let time = user.lastmiming + 150000 // 5 دقائق انتظار

if (new Date() - user.lastmiming < 150000)
return await conn.fakeReply(
m.chat,
`\`🏦 الـبـنـك مـغـلـق حالياً 🔒\`\n\n> سـنـعـود بـعـد: ${msToTime(time - new Date())}`,
`${m.sender}`,
'لا تـقـم بـالـسـبـام 😾',
'status@broadcast'
)

const items = {
buy: {
exp: {eleksirb: 3},
limit: {money: 400},
diamond: {berlian: 5},
joincount: {limit: 15},
emerald: {emasbatang: 5},
berlian: {kyubi: 25},
kyubi: {trash: 15},
gold: {diamond: 35},
money: {kaleng: 2},
tiketcoin: {joincount: 3},
stamina: {potion: 2},
potion: {money: 550},
trash: {eleksirb: 5},
wood: {string: 5},
rock: {kardus: 6},
batu: {coal: 25},
string: {kaleng: 4},
iron: {kyubi: 20},
coal: {trash: 20},
botol: {wood: 4},
kaleng: {potion: 2},
kardus: {trash: 20},
eleksirb: {healtmonster: 2},
emasbatang: {kayu: 30},
kayu: {wood: 40},
sword: {gold: 2},
pancingan: { trash: user.pancingan == 0 ? 5 : 10 },
common: {aqua: 40},
uncoommon: {kyubi: 55},
mythic: {tiketcoin: 17},
legendary: {emerald: 75},
petFood: {tiketcoin: 4}
},
sell: {
exp: {trash: pickRandom([1, 1, 2])},
limit: {eleksirb: pickRandom([1, 4, 1])},
diamond: {tiketcoin: pickRandom([1, 1, 2])},
emerald: {money: pickRandom([10, 500, 1])},
gold: {exp: pickRandom([1, 20, 800])},
money: {aqua: pickRandom([1, 1, 2])},
potion: {botol: pickRandom([1, 1, 3])},
trash: {umpan: pickRandom([1, 1, 2])},
wood: {coal: pickRandom([1, 1, 2])},
iron: {healtmonster: pickRandom([1, 1, 3])},
common: {limit: pickRandom([1, 3, 10])},
legendary: {emerald: pickRandom([1, 4, 20])}
}
}

const item = (args[0] || '').toLowerCase()
const total = Math.floor(isNumber(args[1]) ? Math.min(Math.max(parseInt(args[1]), 1), Number.MAX_SAFE_INTEGER) : 1) * 1
const listItems = Object.fromEntries(Object.entries(items[command.toLowerCase()]).filter(([v]) => v && v in user))

if (!listItems[item]) {
let footer = `╭━━━〔 *قـائـمـة الـمـتـجـر* 〕━━━⬣\n┃\n`
footer += `┃ *الأمـر:* ${usedPrefix + command} [السلعة] [العدد]\n`
footer += `┃ *مـثـال:* ${usedPrefix + command} potion 5\n┃\n`
footer += `┃ 🛒 *الـسـلـع الـمـتـاحـة:*\n`
Object.keys(listItems).map((v) => {
    let paymentMethod = Object.keys(listItems[v])[0]
    footer += `┃ ⇢ 1 ${global.rpgshop.emoticon(v)} = ${listItems[v][paymentMethod]} ${global.rpgshop.emoticon(paymentMethod)}\n`
}).join('')
footer += `╰━━━━━━━━━━━━━━━━━━⬣\n*GOKU BLACK BOT MD*`
return conn.reply(m.chat, footer, m)
}

if (command.toLowerCase() == 'buy') {
let paymentMethod = Object.keys(listItems[item]).find((v) => v in user)
if (user[paymentMethod] < listItems[item][paymentMethod] * total)
return await conn.reply(m.chat, `*❌ مـوارد غـيـر كـافـيـة*\n\nتـحـتـاج إلـى *${listItems[item][paymentMethod] * total - user[paymentMethod]}* ${global.rpgshop.emoticon(paymentMethod)} إضافية لتشتري ${total} ${global.rpgshop.emoticon(item)}.`, m)

user[paymentMethod] -= listItems[item][paymentMethod] * total
user[item] += total
await conn.reply(m.chat, `*✅ تـمـت عـمـلـيـة الـشـراء*\n\n*الـسـلـعـة:* ${item} ${global.rpgshop.emoticon(item)}\n*الـكـمـيـة:* ${total}\n*الـتـكـلـفـة:* ${listItems[item][paymentMethod] * total} ${global.rpgshop.emoticon(paymentMethod)}`, m)

} else {
if (user[item] < total)
return await conn.reply(m.chat, `*❌ لا تـمـتـلـك كـمـيـة كـافـيـة مـن ${item} لـبـيـعـهـا!*`, m)

let paymentMethod = Object.keys(listItems[item]).find((v) => v in user)
user[item] -= total
user[paymentMethod] += listItems[item][paymentMethod] * total
await conn.reply(m.chat, `*✅ تـمـت عـمـلـيـة الـبـيـع*\n\n*الـسـلـعـة:* ${item} ${global.rpgshop.emoticon(item)}\n*الـكـمـيـة:* ${total}\n*الـربـح:* ${listItems[item][paymentMethod] * total} ${global.rpgshop.emoticon(paymentMethod)}`, m)
}
user.lastmiming = new Date() * 1
}

handler.help = ['buy', 'sell']
handler.tags = ['rpg']
handler.command = /^(buy|sell|شراء|بيع)$/i
handler.register = true

export default handler

function msToTime(duration) {
let seconds = Math.floor((duration / 1000) % 60),
minutes = Math.floor((duration / (1000 * 60)) % 60)
return minutes + ' دقيقة و ' + seconds + ' ثانية'
}

function pickRandom(list) {
return list[Math.floor(Math.random() * list.length)]
}

function isNumber(number) {
if (!number) return number
number = parseInt(number)
return typeof number == 'number' && !isNaN(number)
}
