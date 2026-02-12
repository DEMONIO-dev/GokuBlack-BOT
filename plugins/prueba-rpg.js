import { areJidsSameUser } from '@whiskeysockets/baileys'

// العناصر التي يمكن التصنيف بناءً عليها
const leaderboards = ['exp', 'limit', 'level', 'role', 'money', 'joincount', 'premium']

let handler = async (m, {conn, args, participants, usedPrefix, command}) => {
    let users = Object.entries(global.db.data.users).map(([key, value]) => {
        return {...value, jid: key}
    })

    // تصفية العناصر المتاحة في قاعدة البيانات
    let leaderboard = leaderboards.filter((v) => v && users.filter((user) => user && user[v]).length)

    let type = (args[0] || '').toLowerCase()
    const getPage = (item) => Math.ceil(users.filter((user) => user && user[item]).length / 20)

    // رسالة المساعدة في حال عدم اختيار نوع التصنيف
    let wrong = `*⚠️ طريقة الاستخدام الصحيحة:*\n\n*• مثال:* ${usedPrefix + command} level 1\n\n*📍 أنواع التصنيفات المتاحة:*\n${leaderboard
      .map((v) => `│ ▸ ${v} ${global.rpg.emoticon(v)}`)
      .join('\n')}`.trim()

    if (!leaderboard.includes(type)) return m.reply(wrong)

    let page = isNumber(args[1]) ? Math.min(Math.max(parseInt(args[1]), 0), getPage(type)) : 0
    let sortedItem = users.map(toNumber(type)).sort(sort(type))
    let userItem = sortedItem.map(enumGetKey)

    // تنسيق لوحة المتصدرين لـ GOKU BLACK BOT MD
    let text = `
*╭━〔 🏆 قائمة المتصدرين: ${type.toUpperCase()} 〕━⬣*
┃ 
┃ *📑 الصفحة:* ${page + 1} من ${getPage(type)}
┃ *🎖️ ترتيبك:* ${userItem.indexOf(m.sender) + 1} من ${userItem.length}
┃ 
${sortedItem
  .slice(page * 20, page * 20 + 20)
  .map(
    (user, i) =>
      `┃ *${i + 1 + (page * 20)}* 〉 ${
participants.some((p) => areJidsSameUser(user.jid, p.id)) ? `(${conn.getName(user.jid)})` : ''
} @${user.jid.split`@`[0]}\n┃ ▸ *الرصيد:* ${user[type]} ${global.rpg.emoticon(type)}`
  ).join`\n┃ ┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈\n`}
┃ 
*╰━━━━━━━━━━━━━━━━━━⬣*`.trim()

    return m.reply(text, null, {
        mentions: [...userItem.slice(page * 20, page * 20 + 20)].filter((v) => v.split('@')[0])
    })
}

handler.help = ['liga <نوع>']
handler.tags = ['rpg']
// تعريب الأوامر لـ GOKU BLACK BOT MD
handler.command = /^(liga|league|التصنيف|الترتيب|المتصدرين)$/i

export default handler

// --- وظائف المساعدة لترتيب البيانات ---
function sort(property, ascending = true) {
    if (property) return (...args) => args[ascending & 1][property] - args[!ascending & 1][property]
    else return (...args) => args[ascending & 1] - args[!ascending & 1]
}

function toNumber(property, _default = 0) {
    if (property) return (a, i, b) => {
        return { ...b[i], [property]: a[property] === undefined ? _default : a[property] }
    }
    else return (a) => (a === undefined ? _default : a)
}

function enumGetKey(a) {
    return a.jid
}

function isNumber(number) {
    if (!number) return number
    number = parseInt(number)
    return typeof number == 'number' && !isNaN(number)
}
