import fetch from 'node-fetch'

let handler = async (m, { isPrems, conn }) => {
    let user = global.db.data.users[m.sender]
    let premium = user.premium

    // إعداد الجوائز العشوائية (زجاجات، أحجار، صناديق)
    let botol = pickRandom([1, 1, 2, 3, 0]) * 1
    let botolpremium = pickRandom([3, 5, 7, 10]) * 1

    let batu = pickRandom([1, 2, 1, 3]) * 1
    let batupremium = pickRandom([4, 6, 8]) * 1

    let common = pickRandom([1, 0, 2, 1]) * 1
    let commonpremium = pickRandom([2, 3, 5]) * 1

    const recompensas = {
        botol: premium ? botolpremium : botol,
        batu: premium ? batupremium : batu,
        common: premium ? commonpremium : common
    }

    // التحقق من الوقت (ساعة واحدة = 3600000 مللي ثانية)
    let cooldown = 3600000
    let time = user.lasthourly + cooldown
    if (new Date() - user.lasthourly < cooldown) {
        return conn.reply(
            m.chat,
            `*🕒 مهلاً يا ${conn.getName(m.sender)}! لقد استلمت حصتك الساعية بالفعل.*\n\n*⏳ عد مجدداً بعد:*\n*${msToTime(time - new Date())}*`,
            m
        )
    }

    let texto = ''
    for (let reward of Object.keys(recompensas)) {
        if (!(reward in user)) continue
        user[reward] += recompensas[reward]
        texto += `┃ 🔹 *+${recompensas[reward]}* ${global.rpgshop.emoticon(reward)}\n`
    }

    let text = `
╭━━🕐━🕑━🕒━━⬣
┃ ♻️ *المكافأة الساعية!!*
┃ ♻️ *HOURLY DELIVERY!!*
┃ *${premium ? '🎟️ مكافأة ممتازة' : '🆓 مكافأة مجانية'}*
${texto}╰━━🕕━🕔━🕓━━⬣

*🎟️ بريميوم:* ${premium ? '✅' : '❌'}
*👤 المستلم:* ${conn.getName(m.sender)}

> استلم جائزتك القادمة بعد ساعة!`.trim()

    // إرسال المكافأة بصورة وشكل احترافي
    await conn.sendMessage(m.chat, {
        image: { url: 'https://i.imgur.com/mZ8uV5w.jpg' }, // صورة غوكو بلاك
        caption: text,
        contextInfo: {
            externalAdReply: {
                title: 'GOKU BLACK BOT MD - HOURLY',
                body: 'نظام المكافآت التلقائي',
                thumbnailUrl: 'https://i.imgur.com/mZ8uV5w.jpg',
                sourceUrl: 'https://whatsapp.com/channel/0029VajVvLh65yD79998vA1S',
                mediaType: 1
            }
        }
    }, { quoted: m })

    user.lasthourly = new Date() * 1
}

handler.help = ['hourly']
handler.tags = ['xp']
handler.command = ['hourly', 'ساعة', 'ساعية', 'استلام']
handler.level = 4
export default handler

function pickRandom(list) {
    return list[Math.floor(Math.random() * list.length)]
}

function msToTime(duration) {
    let minutes = Math.floor((duration / (1000 * 60)) % 60)
    let seconds = Math.floor((duration / 1000) % 60)
    return `${minutes} دقيقة و ${seconds} ثانية`
}
