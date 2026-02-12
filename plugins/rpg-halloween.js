import fetch from 'node-fetch'

let handler = async (m, { isPrems, conn }) => {
    let fkontak = {
        key: { participants: '0@s.whatsapp.net', remoteJid: 'status@broadcast', fromMe: false, id: 'Halo' },
        message: {
            contactMessage: {
                vcard: `BEGIN:VCARD\nVERSION:3.0\nN:Sy;Bot;;;\nFN:y\nitem1.TEL;waid=${m.sender.split('@')[0]}:${m.sender.split('@')[0]}\nitem1.X-ABLabel:Ponsel\nEND:VCARD`
            }
        },
        participant: '0@s.whatsapp.net'
    }

    // إعدادات الصور والروابط الخاصة بك يا DEMONIO
    let groups = ['https://whatsapp.com/channel/0029VajVvLh65yD79998vA1S'] 
    let gokuImages = [
        'https://i.imgur.com/vIH5SKp.jpg', 
        'https://i.imgur.com/mZ8uV5w.jpg'
    ]

    let user = global.db.data.users[m.sender]
    let premium = user.premium

    // إعداد الجوائز (عشوائية)
    let exp = pickRandom([1000, 2500, 5000]) * 1
    let exppremium = pickRandom([6000, 10000, 15000]) * 1

    let diamond = pickRandom([3, 8, 15]) * 1
    let diamondpremium = pickRandom([20, 35, 50]) * 1

    const recompensas = {
        exp: premium ? exppremium : exp,
        diamond: premium ? diamondpremium : diamond,
        kyubi: premium ? 20 : 5,
        sampah: premium ? 50 : 15,
        sword: premium ? 2 : 1
    }

    // التحقق من الوقت (5 ساعات)
    let cooldown = 18000000 
    let time = user.halloween + cooldown 
    if (new Date() - user.halloween < cooldown) {
        return conn.reply(
            m.chat,
            `*🎃 لقد استلمت مكافأتك بالفعل يا ${conn.getName(m.sender)}!*\n\n*⏳ عد مجدداً بعد:*\n${clockString(time - new Date())}`,
            m
        )
    }

    let texto = ''
    for (let reward of Object.keys(recompensas)) {
        if (!(reward in user)) continue
        user[reward] += recompensas[reward]
        texto += `*+${recompensas[reward]}* ${global.rpgshop.emoticon(reward)}\n`
    }

    let text = `
╭━━👻━🏰━🎃━━⬣
┃ 🔮 *مكافأة الرعب الأسبوعية!!*
┃ 🔮 *GOKU BLACK REWARD!!*
┃ *${premium ? '🎟️ مكافأة العضو الممتاز' : '🆓 مكافأة العضو العادي'}*
╰━━🕯️━🍬━🕸️━━⬣`.trim()

    await conn.sendMessage(m.chat, {
        image: { url: gokuImages.getRandom() },
        caption: text + '\n\n' + texto + `\n*🎟️ بريميوم:* ${premium ? '✅' : '❌'}\n\n> استخدم *#menu* للعودة`,
        contextInfo: {
            externalAdReply: {
                title: 'GOKU BLACK BOT MD - HALLOWEEN',
                body: 'استلم جوائزك الآن!',
                thumbnailUrl: gokuImages.getRandom(),
                sourceUrl: groups[0],
                mediaType: 1
            }
        }
    }, { quoted: fkontak })

    user.halloween = new Date() * 1
}

handler.command = ['halloween', 'هالوين', 'مكافأة_الرعب']
export default handler

function pickRandom(list) {
    return list[Math.floor(Math.random() * list.length)]
}

function clockString(ms) {
    let h = Math.floor(ms / 3600000) % 24
    let m = Math.floor(ms / 60000) % 60
    let s = Math.floor(ms / 1000) % 60
    return `*⏰ ${h} ساعة ، ${m} دقيقة ، ${s} ثانية*`
}
