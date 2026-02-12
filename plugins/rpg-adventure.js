import fetch from 'node-fetch'

const cooldown = 1500000 // 25 دقيقة
let handler = async (m, { usedPrefix, conn }) => {
    let user = global.db.data.users[m.sender]
    
    // إعداد الرموز والهوية
    let fkontak = {
        key: { participant: '0@s.whatsapp.net', remoteJid: 'status@broadcast', fromMe: false, id: 'GOKU_BLACK_ADVENTURE' },
        message: {
            contactMessage: {
                vcard: `BEGIN:VCARD\nVERSION:3.0\nN:Sy;GOKU BLACK;;;\nFN:GOKU BLACK\nitem1.TEL;waid=${m.sender.split('@')[0]}:${m.sender.split('@')[0]}\nitem1.X-ABLabel:Ponsel\nEND:VCARD`
            }
        },
        participant: '0@s.whatsapp.net'
    }

    // فحص الصحة
    if (user.health < 80) {
        return await conn.reply(
            m.chat,
            `⚠️ *صحتك منخفضة جداً!* ( ${user.health}% )\n\nتحتاج إلى 80% من الصحة على الأقل لتبدأ مغامرة جديدة.\nاستخدم أمر *${usedPrefix}heal* لتعالج نفسك أولاً.`,
            fkontak,
            m
        )
    }

    // فحص وقت الراحة (Cooldown)
    let timers = cooldown - (new Date() - user.lastadventure)
    if (new Date() - user.lastadventure <= cooldown) {
        return await conn.reply(
            m.chat,
            `⏳ *أنت متعب حالياً يا ${conn.getName(m.sender)}!*\n\nلقد عدت للتو من مغامرة شاقة، ارتاح قليلاً.\nوقت الراحة المتبقي: *${timers.toTimeString()}*`,
            fkontak,
            m
        )
    }

    // جلب بيانات عشوائية لدولة من البنك الدولي
    let ct = ['AF', 'DZ', 'AR', 'AU', 'BR', 'CA', 'CN', 'EG', 'FR', 'DE', 'IN', 'ID', 'IT', 'JP', 'MX', 'MA', 'RU', 'SA', 'ES', 'TR', 'AE', 'GB', 'US']
    let ke = await fetch(`https://api.worldbank.org/v2/country/${ct.getRandom()}?format=json`)
    let kt = await ke.json()
    
    // خريطة الموقع (Yandex Maps)
    let pp = `https://static-maps.yandex.ru/1.x/?lang=ar_AR&ll=${kt[1][0].longitude},${kt[1][0].latitude}&z=4&l=map&size=600,300`

    const rewards = reward(user)
    let resultText = `🛫 *أنت الآن في مغامرة داخل: » ${kt[1][0].name}* 🌍\n`
    resultText += `━━━━━━━━━━━━━━━━━━━━\n`
    resultText += `📍 *العاصمة:* ${kt[1][0].capitalCity}\n`
    resultText += `🗺️ *الإحداثيات:* ${kt[1][0].latitude}, ${kt[1][0].longitude}\n`
    resultText += `━━━━━━━━━━━━━━━━━━━━\n\n`
    resultText += `🏞️ *انتهت الرحلة! إليك ما حدث:* \n`

    // حساب الخسائر (الصحة والدرع)
    for (const lost in rewards.lost) {
        if (user[lost]) {
            const total = rewards.lost[lost].getRandom()
            user[lost] -= total * 1
            if (total) resultText += `\n💔 *خسرت ${lost}:* ${total}`
        }
    }

    resultText += `\n\n✨ *الجوائز التي حصلت عليها:*`
    // حساب الجوائز
    for (const rewardItem in rewards.reward) {
        if (rewardItem in user) {
            const total = rewards.reward[rewardItem].getRandom()
            user[rewardItem] += total * 1
            if (total) resultText += `\n🎁 *${rewardItem}:* +${total} ${global.rpg.emoticon(rewardItem) || ''}`
        }
    }

    // إرسال النتيجة مع الخريطة
    await conn.sendFile(m.chat, pp, 'map.jpg', resultText.trim(), fkontak)
    
    user.lastadventure = new Date() * 1
}

handler.help = ['adventure']
handler.tags = ['rpg']
handler.command = /^(adventure|adv|مغامرة|استكشاف)$/i
handler.register = true

export default handler

function reward(user = {}) {
    let rewards = {
        reward: {
            money: [100, 200, 300, 400],
            exp: [100, 250, 500],
            trash: [10, 50, 100],
            potion: [0, 1, 2],
            rock: [0, 1, 5],
            wood: [0, 1, 3],
            iron: [0, 0, 1],
            common: [0, 1, 2],
            diamond: [0, 0, 0, 1, 0]
        },
        lost: {
            health: [5, 10, 15, 20],
            armordurability: [1, 2, 5]
        }
    }
    return rewards
}
