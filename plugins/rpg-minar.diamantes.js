let handler = async (m, {conn, isPrems}) => {
let user = global.db.data.users[m.sender]
let premium = user.premium
let minar = `${pickRandom([
    'يا لك من محترف 😎 لقد قمت بتعدين',
    '🌟✨ رائع!! لقد حصلت على',
    'واو!! أنت عامل منجم أسطوري ⛏️ وجدت',
    'تم التعدين بنجاح!!',
    '😲 لقد نجحت في استخراج كمية قدرها',
    'أرباحك ستنفجر لأنك عدّنت',
    '⛏️⛏️⛏️⛏️⛏️ جاري استخراج الألماس...',
    '🤩 نعم!!! الآن تمتلك',
    'المنجم يبتسم لك، لقد حصلت على',
    '😻 يا لك من محظوظ في التعدين',
    '♻️ تمت المهمة بنجاح، استخرجت',
    '⛏️ المنجم كافأك بـ',
    '🛣️ وجدت مكاناً سرياً وبالتعدين فيه حصلت على',
    '👾 بفضل مهاراتك، زادت ثروتك بمقدار',
    'تهانينا!! الآن لديك في حقيبتك',
    '⛏️⛏️⛏️ حصلت على'
  ])}`

let pp = 'https://us.123rf.com/450wm/emojiimage/emojiimage1802/emojiimage180200332/95468325-mont%C3%B3n-de-piedras-preciosas-diamantes-azules-brillantes-concepto-de-joyas-caras-s%C3%ADmbolo-de-riqueza-d.jpg?ver=6'

// حساب الجوائز العشوائية
let kyubi = `${pickRandom([0, 1, 3, 1, 2])}` * 1
let kyubipremium = `${pickRandom([2, 3, 5, 9, 10, 7])}` * 1

let diamond = `${pickRandom([0, 1, 0, 0, 2])}` * 1
let diamondpremium = `${pickRandom([3, 4, 5, 5, 5])}` * 1

let tiketcoin = `${pickRandom([1, 0, 0, 1, 0, 0, 2])}` * 1
let tiketcoinpremium = `${pickRandom([2, 3, 4, 5, 2, 3, 3])}` * 1

const recompensas = {
kyubi: premium ? kyubipremium : kyubi,
diamond: premium ? diamondpremium : diamond,
tiketcoin: premium ? tiketcoinpremium : tiketcoin
}

let limit = `${pickRandom([2, 3, 4, 5, 0, 1, 6, 7, 8, 9, 10])}` * 1
let limitpremium = `${pickRandom([4, 7, 8, 9, 11, 13, 16, 17, 19, 22, 24, 26, 28, 30])}` * 1

let time = user.lastdiamantes + 900000 // مدة الانتظار 15 دقيقة
if (new Date() - user.lastdiamantes < 900000)
return await conn.reply(
m.chat,
`*⏱️ انتظر مدة ${msToTime(time - new Date())} للعودة إلى التعدين مجدداً ${global.rpgshopp.emoticon('limit')}⛏️*`,
m
)

user.limit += premium ? limitpremium : limit
let texto = ''
for (let reward of Object.keys(recompensas)) {
if (!(reward in user)) continue
user[reward] += recompensas[reward]
texto += `+${recompensas[reward]} ${global.rpgshop.emoticon(reward)}\n`
}

let gat = `*${premium ? '🎟️ مكافأة مـمـيـزة (VIP)' : '🆓 مكافأة مـجـانـيـة'}*\n*${minar}*\n*${premium ? limitpremium : limit} ${global.rpgshop.emoticon('limit')}*\n\n🎁 🎁 𝗕 𝗢 𝗡 𝗨 𝗦 🎁 🎁\n\n${texto}\n\n🎟️ المميز ⇢ ${premium ? '✅' : '❌'}\n*GOKU BLACK BOT MD*`

await conn.sendFile(m.chat, pp, 'mine.jpg', gat, m)

user.lastdiamantes = new Date() * 1
}

handler.help = ['minar3']
handler.tags = ['rpg']
handler.command = ['minar3', 'تعدين3', 'تعدين_ألماس', 'mine3', 'minardiamantes']
handler.register = true

export default handler

function msToTime(duration) {
var seconds = Math.floor((duration / 1000) % 60),
minutes = Math.floor((duration / (1000 * 60)) % 60),
hours = Math.floor((duration / (1000 * 60 * 60)) % 24)

hours = hours < 10 ? '0' + hours : hours
minutes = minutes < 10 ? '0' + minutes : minutes
seconds = seconds < 10 ? '0' + seconds : seconds

return minutes + ' دقيقة و ' + seconds + ' ثانية '
}

function pickRandom(list) {
return list[Math.floor(Math.random() * list.length)]
}
