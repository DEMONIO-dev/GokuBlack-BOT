import fetch from 'node-fetch'
import axios from 'axios'

let handler = async (m, {conn, isPrems}) => {
let user = global.db.data.users[m.sender]
let premium = user.premium

const getRandomInRange = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min

// إعداد الجوائز العشوائية
let exp = getRandomInRange(1500, 5000)
let exppremium = getRandomInRange(5001, 10000)

let money = getRandomInRange(800, 4000)
let moneypremium = getRandomInRange(4001, 7500)

let potion = getRandomInRange(1, 3)
let potionpremium = getRandomInRange(4, 5)

let tiketcoin = getRandomInRange(1, 2)
let tiketcoinpremium = getRandomInRange(3, 5)

let eleksirb = getRandomInRange(1, 4)
let eleksirbpremium = getRandomInRange(5, 8)

let umpan = getRandomInRange(10, 50)
let umpanpremium = getRandomInRange(51, 100)

const recompensas = {
exp: premium ? exppremium : exp,
money: premium ? moneypremium : money,
potion: premium ? potionpremium : potion,
tiketcoin: premium ? tiketcoinpremium : tiketcoin,
eleksirb: premium ? eleksirbpremium : eleksirb,
umpan: premium ? umpanpremium : umpan
}

let time = user.lastclaim + 1800000 // 30 دقيقة
if (new Date() - user.lastclaim < 1800000)
return await conn.reply(
m.chat,
`*لقد استلمت هديتك بالفعل!* 🎁\n\nتستطيع الحصول على الهدية التالية بعد: *${msToTime(time - new Date())}*`,
m
)

let texto = ''
for (let reward of Object.keys(recompensas)) {
if (!(reward in user)) continue
user[reward] += recompensas[reward]
texto += `*+${recompensas[reward]}* ${global.rpgshop.emoticon(reward)}\n`
}

let text = `☃️🎁 *هدية الأعياد* 🎁🎄\n> ${premium ? '🎟️ جائزة المميز (VIP)' : '🆓 جائزة مجانية'}\n\n_${global.messagesNav}_\n`

// صور عشوائية للهدية
let img = [
'https://qu.ax/AAXbK.jpg',
'https://qu.ax/KQCkB.jpeg',
'https://qu.ax/Ubiaj.jpeg',
'https://qu.ax/QDqWy.jpeg',
'https://qu.ax/PXewx.jpeg',
'https://qu.ax/xxJLu.jpeg'
].getRandom()

await conn.sendFile(m.chat, img, 'navidad.jpg', `${text}\n${texto}\n\n*GOKU BLACK BOT MD*`, m)
user.lastclaim = new Date() * 1
}

handler.command = ['navidad', 'كريسماس', 'هدية_العيد', 'christmas']
handler.level = 3
handler.register = true

export default handler

// رسائل التهنئة المعربة
global.messagesNav = [
'🎄 أتمنى لك يوماً مليئاً بالبهجة والسعادة!',
'🎅 نرجو لك موسماً مليئاً بالنور والسلام والوئام.',
'🎁 فلتنير روح الأعياد طريقك وتملأ قلبك بالسرور.',
'✨ شكراً لدعمك المستمر، نرسل لك أطيب تمنياتنا.',
'❄️ نتمنى لك حظاً سعيداً وصحة ونجاحاً باهراً!',
'🌟 ليلمع سحر الأعياد في منزلك وفي قلبك دائماً.',
'❤️ شكراً لأنك جزء من عائلة البوت. أطيب التهاني!',
'🎄 في هذا الوقت من العام، نتمنى أن تتحقق كل أحلامك.',
'🎅 نرجو أن تنال من البركات بقدر النجوم في السماء.',
'🎁 شكراً لعام رائع! نرجو أن تجلب لك الأيام القادمة الأمل.',
'✨ نرسل لك عناقاً مليئاً بالمودة في هذه الأجواء الجميلة.',
'❄️ لا تفقد حماسك أبداً! أعياد سعيدة وعام جديد مزدهر.',
'🌟 شارك اللحظات المميزة مع من تحب دائماً.',
'❤️ نقدر كل لحظة قضيتها معنا هذا العام. شكراً لك!',
'🎄 فلتملأ أصوات الفرح حياتك بالبهجة.',
'🎅 استلم هذه الرسالة كهدية بسيطة من السعادة.',
'🎁 تكون الأعياد أفضل عندما تشاركها مع أشخاص مميزين. شكراً لوجودك!',
'✨ نرجو أن تكون هذه البداية لأشياء عظيمة في حياتك.',
'❄️ استمتع، اضحك واحتفل مع أحبابك!',
'🌟 شكراً لدعمك هذا العام. نتمنى لك الأفضل دائماً!'
].getRandom()

function msToTime(duration) {
let seconds = Math.floor((duration / 1000) % 60),
minutes = Math.floor((duration / (1000 * 60)) % 60),
hours = Math.floor((duration / (1000 * 60 * 60)) % 24)

return `${hours} ساعة، ${minutes} دقيقة، ${seconds} ثانية`
}
