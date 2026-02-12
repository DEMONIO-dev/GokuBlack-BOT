import { canLevelUp, xpRange } from '../lib/levelling.js'
import { levelup } from '../lib/canvas.js'
import '../plugins/_content.js'

let handler = (m) => m
handler.before = async function (m, {conn, usedPrefix}) {
if (!db.data.chats[m.chat].autolevelup) return
let who = m.mentionedJid && m.mentionedJid[0] ? m.mentionedJid[0] : m.fromMe ? conn.user.jid : m.sender
let ppch = await conn.profilePictureUrl(who, 'image').catch((_) => gataMenu)
let mentionedJid = [who]
let username = conn.getName(who)
let userName = m.pushName || 'Anónimo'

let user = global.db.data.users[m.sender]
let chat = global.db.data.chats[m.chat]
if (m.chat === '120363336642332098@newsletter') return
if (m.fromMe) return
if (!chat.autolevelup) return !0

let level = user.level
let before = user.level * 1
while (canLevelUp(user.level, user.exp, global.multiplier)) user.level++
if (before !== user.level) {
let currentRole = Object.entries(roles)
.sort((a, b) => b[1] - a[1])
.find(([, minLevel]) => level + 1 >= minLevel)[0]
let nextRole = Object.entries(roles)
.sort((a, b) => a[1] - b[1])
.find(([, minLevel]) => level + 2 < minLevel)[0]

if (level >= 1) {
user.role = currentRole
let chtxt = `✨ مبروك يا *${userName}*، لقد حصلت على رتبة جديدة!\n\n\`الرتبة الجديدة:\`\n${currentRole}`
if (nextRole) {
chtxt += `\n\n> الرتبة القادمة هي ${nextRole} عند *مستوى ${roles[nextRole]}*. استمر في التفاعل!`
}

await global.conn.sendMessage(
ch.ch1,
{
text: chtxt,
contextInfo: {
externalAdReply: {
title: '【 🔔 إشعار عام 🔔 】',
body: '😎 شخص ما حصل على رتبة جديدة!',
thumbnailUrl: ppch,
sourceUrl: md,
mediaType: 1,
showAdAttribution: false,
renderLargerThumbnail: false
}
}
},
{quoted: null}
)
}

conn.reply(
m.chat,
`*╭━⊰ ${username} ⊱━დ*
*┃ ${lenguajeGB.smsAutoLv2()} ${before}*
*┃ ${lenguajeGB.smsAutoLv3()} ${user.level}*
*┃ ${lenguajeGB.smsAutoLv4()}* ${user.role}
*┃ التاريخ:* ${new Date().toLocaleString('ar-DZ')}
*╰━⊰ ${lenguajeGB.smsAutoLv1()} ⊱━━დ*

*_${lenguajeGB.smsAutoLv6()}_*`,
fkontak,
{
contextInfo: {
externalAdReply: {
mediaUrl: null,
mediaType: 1,
description: null,
title: '𝗚𝗢𝗞𝗨 𝗕𝗟𝗔𝗖𝗞 𝗕𝗢𝗧 𝗠𝗗',
body: ' 🥊 نظام ليفل غوكو بلاك 🥊 ',
previewType: 0,
thumbnail: gataImg,
sourceUrl: md
}
}
}
)

// نظام الجوائز (تم الحفاظ عليه كما هو لضمان عمل البوت)
let especial = ['limit', 'diamond', 'joincount', 'emerald', 'berlian', 'kyubi', 'gold', 'money', 'tiketcoin', 'stamina'].getRandom()
let especial2 = ['potion', 'aqua', 'trash', 'wood', 'rock', 'batu', 'string', 'iron', 'coal', 'botol', 'kaleng', 'kardus'].getRandom()
let especial3 = ['eleksirb', 'emasbatang', 'emasbiasa', 'rubah', 'sampah', 'serigala', 'kayu', 'sword', 'umpan', 'healtmonster', 'emas', 'pancingan', 'pancing'].getRandom()
let especial4 = ['common', 'uncoommon', 'mythic', 'pet', 'gardenboxs', 'legendary'].getRandom()

let especialCant = Math.floor(Math.random() * (9 - 6 + 1)) + 6 
let especialCant2 = Math.floor(Math.random() * (10 - 6 + 1)) + 6 
let especialCant3 = Math.floor(Math.random() * (10 - 6 + 1)) + 6 
let especialCant4 = Math.floor(Math.random() * (3 - 2 + 1)) + 2 

if (level >= 1) {
let chtxt =
`👤 *المستخدم:* ${userName}\n🆙 *المستوى السابق:* ${before}\n🆕 *المستوى الحالي:* ${level + 1}\n👾 *الرتبة:* ${user.role}\n🥊 *البوت:* ${gt}${
          (level + 1) % 5 === 0
            ? `\n\n💰 *مكافأة الوصول للمستوى ${level + 1}:*
🎁 *بونص:* \`X${Math.floor((level + 1 - 5) / 10) + 1}\`
- *${especialCant * (Math.floor((level + 1 - 5) / 10) + 1)} ${global.rpgshop.emoticon(especial)}*
- *${especialCant2 * (Math.floor((level + 1 - 5) / 10) + 1)} ${global.rpgshop.emoticon(especial2)}*
- *${especialCant3 * (Math.floor((level + 1 - 5) / 10) + 1)} ${global.rpgshop.emoticon(especial3)}*
- *${especialCant4 * (Math.floor((level + 1 - 5) / 10) + 1)} ${global.rpgshop.emoticon(especial4)}*

> 👀 المكافأة القادمة في *المستوى ${level + 6}*`
: ''
}`.trim()
      await global.conn.sendMessage(
        ch.ch1,
        {
          text: chtxt,
          contextInfo: {
            externalAdReply: {
              title: '【 🔔 إشعار الارتقاء 🔔 】',
              body: '⭐ مبروك الارتقاء لمستوى جديد!',
              thumbnailUrl: ppch,
              sourceUrl: md,
              mediaType: 1,
              showAdAttribution: false,
              renderLargerThumbnail: false
            }
          }
        },
        {quoted: null}
      )
    }

    if (user.level == 5 || user.level == 10 || user.level == 15 || user.level == 20 || user.level == 25 || user.level == 30) {
      conn.reply(
        m.chat,
        `*لقد وصلت للمستوى ${user.level}!!* 🏆
🥊 *جوائزك:*
𓃠 *${especialCant} ${global.rpgshop.emoticon(especial)}*
𓃠 *${especialCant2} ${global.rpgshop.emoticon(especial2)}*
𓃠 *${especialCant3} ${global.rpgshop.emoticon(especial3)}*
𓃠 *${especialCant4} ${global.rpgshop.emoticon(especial4)}*`,
        m,
        {
          contextInfo: {
            externalAdReply: {
              mediaUrl: null,
              mediaType: 1,
              description: null,
              title: gt,
              body: '𝗚𝗢𝗞𝗨 𝗕𝗟𝗔𝗖𝗞 𝗕𝗢𝗧 𝗠𝗗',
              previewType: 0,
              thumbnail: gataImg,
              sourceUrl: md
            }
          }
        }
      )
      user[especial] += especialCant
      user[especial2] += especialCant2
      user[especial3] += especialCant3
      user[especial4] += especialCant4
    }
}
export default handler
