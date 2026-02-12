const items = [
'limit',
'exp',
'joincount',
'money',
'potion',
'trash',
'wood',
'rock',
'string',
'petFood',
'emerald',
'diamond',
'gold',
'iron',
'common',
'uncoommon',
'mythic',
'legendary',
'pet'
]
let confirmation = {}

async function handler(m, {conn, args, usedPrefix, command}) {
if (confirmation[m.sender]) return m.reply('*⚠️ أنت تقوم بعملية تحويل بالفعل، انتظر حتى تنتهي!*')
let user = global.db.data.users[m.sender]
const item = items.filter((v) => v in user && typeof user[v] == 'number')

let lol = `💱 *نـظـام الـتـحـويـل الـبـنـكـي* 💱
    
*الأمـر:* ${usedPrefix + command} [النوع] [الكمية] [@منشن]
*مـثـال:* ${usedPrefix + command} exp 30 @${m.sender.split('@')[0]}

╭━━━━━━━━━━━━━━━━━━ ღ
┃ ✅ *الـموارد الـمـتـاحـة لـلـتـحـويـل*
┃──────────────
┃ limit *= الألـمـاس* 💎
┃ money *= عـمـلات* 🪙
┃ exp *= خـبـرة* ⚡
╰━━━━━━━━━━━━━━━━━━ ღ 
`.trim()

const type = (args[0] || '').toLowerCase()
if (!item.includes(type)) return m.reply(lol)
const count = Math.min(Number.MAX_SAFE_INTEGER, Math.max(1, isNumber(args[1]) ? parseInt(args[1]) : 1)) * 1
let who = m.mentionedJid && m.mentionedJid[0] ? m.mentionedJid[0] : args[2] ? args[2].replace(/[@ .+-]/g, '') + '@s.whatsapp.net' : ''

if (!who) return m.reply(`*⚠️ يـرجـى تـحـديـد الـمـسـتـخـدم عـن طـريـق الـمـنـشـن!*`)
if (!(who in global.db.data.users)) return m.reply(`*❌ هـذا الـمـسـتـخـدم غـيـر مـوجـود فـي قـاعـدة بـيـانـاتـي!*`)
if (user[type] * 1 < count) return m.reply(`*❌ رصـيـدك غـيـر كـافٍ لـتـحـويـل ${count} مـن ${type}!*`)

let confirm = `
⚠️ *تـأكـيـد عـمـلـيـة الـتـحـويـل* ⚠️

💹 *سـتـقـوم بـتـحـويـل:* ${count} ${type}
👤 *إلـى:* @${(who || '').replace(/@s\.whatsapp\.net/g, '')}

*هـل تـريـد الاسـتـمـرار؟*
لـديـك 60 ثـانـيـة فـقـط!!

أكـتـب: *(نعم)* لـلـموافقة
أكـتـب: *(لا)* لإلـغـاء الـعـمـلـيـة\n\n*GOKU BLACK BOT MD*`.trim()

await conn.reply(m.chat, confirm, m, {mentions: [who]})

confirmation[m.sender] = {
sender: m.sender,
to: who,
message: m,
type,
count,
timeout: setTimeout(() => (conn.reply(m.chat, '*⌛ انـتـهى الـوقـت، تـم إلـغـاء الـعـمـلـيـة تـلـقـائـيـاً!*', m), delete confirmation[m.sender]), 60 * 1000)
}
}

handler.before = async (m) => {
if (m.isBaileys) return
if (!(m.sender in confirmation)) return
if (!m.text) return
let {timeout, sender, message, to, type, count} = confirmation[m.sender]
if (m.id === message.id) return
let user = global.db.data.users[sender]
let _user = global.db.data.users[to]

if (/^لا|no$/i.test(m.text)) {
clearTimeout(timeout)
delete confirmation[sender]
return m.reply('*❌ تـم إلـغـاء الـتـحـويـل بـنـجـاح.*')
}

if (/^نعم|si|yes$/i.test(m.text)) {
let previous = user[type] * 1
let _previous = _user[type] * 1
user[type] -= count * 1
_user[type] += count * 1
if (previous > user[type] * 1 && _previous < _user[type] * 1)
m.reply(`✅ *تـمـت الـعـمـلـيـة بـنـجـاح:*\n\nتـم تـحـويـل *${count} ${type}* إلـى @${(to || '').replace(/@s\.whatsapp\.net/g, '')}`, null, {
mentions: [to]
})
else {
user[type] = previous
_user[type] = _previous
m.reply(`*❌ حـدث خـطأ أثـنـاء تـحـويـل ${count} ${type} إلـى* *@${(to || '').replace(/@s\.whatsapp\.net/g, '')}*`, null, {mentions: [to]})
}
clearTimeout(timeout)
delete confirmation[sender]
}
}

handler.help = ['transfer']
handler.tags = ['xp']
handler.command = ['payxp', 'transfer', 'تحويل', 'ارسل', 'انقل']
handler.register = true

export default handler

function isNumber(x) {
return !isNaN(x)
}
