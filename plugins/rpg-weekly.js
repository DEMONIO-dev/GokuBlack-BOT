import fetch from 'node-fetch'

let handler = async (m, {isPrems, conn}) => {
    let user = global.db.data.users[m.sender]
    let premium = user.premium

    // إعدادات الجوائز العشوائية (للمستخدم العادي)
    let exp = `${pickRandom([1000, 1800, 2500, 3000, 3700, 4400, 5000, 5500, 6000, 6500])}` * 1
    let diamond = `${pickRandom([3, 5, 8, 9, 11, 13, 16, 18, 19, 20])}` * 1
    let kyubi = `${pickRandom([5, 8, 15, 16, 25, 28, 30])}` * 1
    let sampah = `${pickRandom([3, 3, 5, 7, 9, 14, 15])}` * 1
    let sword = `${pickRandom([1, 1, 2, 2, 1])}` * 1
    let uncoommon = `${pickRandom([2, 2, 2, 3, 3, 3, 4, 4, 4, 5])}` * 1
    let mythic = `${pickRandom([2, 2, 2, 1, 2, 1, 1, 2, 1, 3])}` * 1

    // إعدادات الجوائز العشوائية (لمستخدمين البريميوم - جوائز أعلى)
    let exppremium = `${pickRandom([3000, 4500, 6600, 8500, 9999, 10500, 11600, 12650, 13479, 15000])}` * 1
    let diamondpremium = `${pickRandom([8, 14, 18, 22, 27, 29, 33, 36, 38, 40])}` * 1
    let kyubipremium = `${pickRandom([12, 19, 25, 34, 44, 50])}` * 1
    let sampahpremium = `${pickRandom([5, 8, 16, 21, 25, 30])}` * 1
    let swordpremium = `${pickRandom([2, 3, 3, 5, 8])}` * 1
    let uncoommonpremium = `${pickRandom([5, 5, 5, 5, 5, 7, 7, 9, 9, 10])}` * 1
    let mythicpremium = `${pickRandom([2, 2, 3, 3, 3, 3, 4, 4, 4, 3])}` * 1

    const recompensas = {
        exp: premium ? exppremium : exp,
        diamond: premium ? diamondpremium : diamond,
        kyubi: premium ? kyubipremium : kyubi,
        sampah: premium ? sampahpremium : sampah,
        sword: premium ? swordpremium : sword,
        uncoommon: premium ? uncoommonpremium : uncoommon,
        mythic: premium ? mythicpremium : mythic
    }

    // فحص الوقت (كل 3 أيام كما في كودك الأصلي)
    let time = user.lastweekly + 259200000 
    if (new Date() - user.lastweekly < 259200000) return await conn.reply(
        m.chat,
        `*🛑 لقـد استلمت مكافأتك الأسبوعية بالفعل!*\n\n*⏳ عُد مجدداً خلال:*\n${clockString(time - new Date() * 1)}`,
        m
    )

    let texto = ''
    for (let reward of Object.keys(recompensas)) {
        if (!(reward in user)) continue
        user[reward] += recompensas[reward]
        texto += `┃ ⇢ *+${recompensas[reward]}* ${global.rpgshop.emoticon(reward)}\n`
    }

    let text = `╭━━⛅━☃️━⛈️━━⬣
┃ ☀️ *المكـافأة الأسبوعية*
┃ 🌕 *WEEKLY REWARD*
┃
┃ *النوع:* ${premium ? '🎟️ بريميوم (خاص)' : '🆓 مجاني (عادي)'}
${texto}
╰━━💫━🌈━🌛━━⬣

🎟️ *بريميوم:* ${premium ? '✅' : '❌'}
${wm}`

    let pp = 'https://telegra.ph/file/aea15921a50814cf331ae.jpg'
    
    await conn.sendMessage(m.chat, { 
        image: { url: pp }, 
        caption: text, 
        mentions: conn.parseMention(text) 
    }, { quoted: m })

    user.lastweekly = new Date() * 1
}

handler.help = ['weekly']
handler.tags = ['rpg']
handler.command = ['weekly', 'اسبوعي', 'أسبوعي', 'مكافأة_اسبوعية']
handler.level = 7

export default handler

function pickRandom(list) {
    return list[Math.floor(Math.random() * list.length)]
}

function clockString(ms) {
    let d = isNaN(ms) ? '--' : Math.floor(ms / 86400000) % 30
    let h = isNaN(ms) ? '--' : Math.floor(ms / 3600000) % 24
    let m = isNaN(ms) ? '--' : Math.floor(ms / 60000) % 60
    let s = isNaN(ms) ? '--' : Math.floor(ms / 1000) % 60
    return [
        '┃ ', d, ' *أيام*\n',
        '┃ ', h, ' *ساعات*\n',
        '┃ ', m, ' *دقائق*\n',
        '┃ ', s, ' *ثواني*'
    ].map((v) => v.toString().padStart(2, 0)).join('')
}
