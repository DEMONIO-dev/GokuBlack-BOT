import fetch from 'node-fetch'

let handler = async (m, { isPrems, conn, usedPrefix }) => {
    let user = global.db.data.users[m.sender]
    let premium = user.premium

    // إعداد المكافآت العشوائية (العادية)
    let exp = pickRandom([500, 600, 700, 800, 900, 999, 1000, 1300, 1500, 1800])
    let money = pickRandom([300, 500, 700, 900, 500, 800, 900, 1100, 1350, 1500])
    let potion = pickRandom([1, 2, 3, 4, 5])
    let tiketcoin = pickRandom([1, 0, 0, 2, 0])
    let eleksirb = pickRandom([1, 1, 1, 3, 1, 2, 2, 1, 5, 8])
    let umpan = pickRandom([10, 20, 30, 40, 50, 60, 70, 80, 90, 100])

    // إعداد المكافآت العشوائية (البريميوم ✅)
    let exppremium = pickRandom([1000, 1500, 1800, 2100, 2500, 2900, 3300, 3600, 4000, 4500])
    let moneypremium = pickRandom([800, 1300, 1600, 1900, 2200, 2500, 2700, 3000, 3300, 3500])
    let potionpremium = pickRandom([2, 4, 6, 9, 12])
    let tiketcoinpremium = pickRandom([2, 1, 1, 3, 4])
    let eleksirbpremium = pickRandom([3, 3, 5, 3, 8, 3, 4, 4, 10, 7])
    let umpanpremium = pickRandom([30, 60, 90, 120, 150, 180, 210, 240, 270, 300])

    const recompensas = {
        exp: premium ? exppremium : exp,
        money: premium ? moneypremium : money,
        potion: premium ? potionpremium : potion,
        tiketcoin: premium ? tiketcoinpremium : tiketcoin,
        eleksirb: premium ? eleksirbpremium : eleksirb,
        umpan: premium ? umpanpremium : umpan
    }

    let time = user.lastclaim + 7200000 // مدة الانتظار: ساعتان
    if (new Date() - user.lastclaim < 7200000) {
        return await conn.reply(m.chat, `🎁 *لقد استلمت هديتك بالفعل!*\n\nعد مجدداً بعد: *${msToTime(time - new Date())}* للاستلام مرة أخرى.`, m)
    }

    let texto = ''
    for (let reward of Object.keys(recompensas)) {
        if (!(reward in user)) continue
        user[reward] += recompensas[reward]
        texto += `┃ ${global.rpgshop.emoticon(reward)} *+${recompensas[reward].toLocaleString()}*\n`
    }

    let text = `
╭━━🎁━🎁━🎁━━⬣
┃ ✨ *لقد حصلت على هدية!*
┃ ✨ *GOKU BLACK GIFT*
┃ ┈┈┈┈┈┈┈┈┈┈┈┈┈
┃ *النوع:* ${premium ? '🎟️ بريميوم' : '🆓 مجانية'}
${texto}╰━━🎁━🎁━🎁━━⬣`.trim()

    let img = 'https://img.freepik.com/vector-gratis/gente-diminuta-enormes-cajas-regalo-ilustرacion-vectorial-plana_74855-25016.jpg?w=2000'

    await conn.sendMessage(m.chat, {
        image: { url: img },
        caption: text,
        contextInfo: {
            mentionedJid: [m.sender],
            externalAdReply: {
                title: '🎁 المطالبة اليومية - غوكو بلاك',
                body: `استلم هديتك كل ساعتين!`,
                thumbnailUrl: img,
                sourceUrl: 'https://whatsapp.com/channel/0029VajVvLh65yD79998vA1S',
                mediaType: 1,
                renderLargerThumbnail: false
            }
        }
    }, { quoted: m })

    user.lastclaim = new Date() * 1
}

handler.help = ['claim']
handler.tags = ['xp']
handler.command = ['daily', 'reclamar', 'استلام', 'هدية', 'claim']

export default handler

function pickRandom(list) {
    return list[Math.floor(Math.random() * list.length)]
}

function msToTime(duration) {
    let minutes = Math.floor((duration / (1000 * 60)) % 60)
    let hours = Math.floor((duration / (1000 * 60 * 60)) % 24)
    return `*${hours} ساعة و ${minutes} دقيقة*`
}
