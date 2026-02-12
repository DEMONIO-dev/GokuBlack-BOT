import fetch from 'node-fetch'
let {MessageType} = (await import(global.baileys)).default

let handler = async (m, {conn}) => {
let name = global.db.data.users[m.sender].name
let user = global.db.data.users[m.sender]

// جلب متغيرات الأسماك من قاعدة البيانات
let { paus, kepiting, gurita, cumi, buntal, dory, lumba, lobster, hiu, udang, ikan, orca } = user

let pp = gataMenu.getRandom()
let peces = `🌊🌊 *حوض الأسماك الخاص بك* 🌊🌊
👤 *اللاعب:* ${name}

╭━━━━━━━━━⬣ 
┃ *🎏 قائمة الأسماك والمخلوقات*
┃ *╸╸╸╸╸╸╸╸╸╸╸╸╸╸*
┃ 🦈 *القرش (Shark) » ${hiu}*
┃ 🐟 *سمك عادي (Fish) » ${ikan}*
┃ 🐠 *سمكة دوري (Dory) » ${dory}*
┃ 🐋 *الأوركا (Orca) » ${orca}*
┃ 🐳 *الحوت (Whale) » ${paus}*
┃ 🦑 *الحبار (Squid) » ${cumi}*
┃ 🐙 *الأخطبوط (Octopus) » ${gurita}*
┃ 🐡 *السمك المنفوخ » ${buntal}*
┃ 🦐 *الروبيان (Shrimp) » ${udang}*
┃ 🐬 *الدلفين (Dolphin) » ${lumba}*
┃ 🦞 *الاستاكوزا (Lobster) » ${lobster}*
┃ 🦀 *السرطان (Crab) » ${kepiting}*
╰━━━━━━━━━⬣
🎏 *الإجمالي: ${paus + kepiting + gurita + cumi + buntal + dory + lumba + lobster + hiu + udang + ikan + orca} قطعة*

*GOKU BLACK BOT MD*`.trim()

conn.sendMessage(
m.chat,
{image: {url: pp}, caption: peces, mentions: conn.parseMention(peces)},
{quoted: m, ephemeralExpiration: 24 * 60 * 100}
)
}

handler.help = ['piscina']
handler.tags = ['rpg']
handler.command = /^(picina|piscina|peces|أسماك|اسماك|حوض|الأسماك)$/i
handler.register = true

export default handler

const more = String.fromCharCode(8206)
const readMore = more.repeat(4001)
