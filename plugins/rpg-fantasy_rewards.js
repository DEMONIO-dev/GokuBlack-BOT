import fs from 'fs'

const fantasyDBPath = './fantasy.json'
let usuarioExistente, logro, fake = null

let handler = (m) => m
handler.before = async function (m, { conn }) {
    const userId = m.sender
    let user = global.db.data.users[userId]
    let fantasyDB = []

    if (fs.existsSync(fantasyDBPath)) {
        const data = fs.readFileSync(fantasyDBPath, 'utf8')
        fantasyDB = JSON.parse(data)
    }

    // جداول المكافآت المعربة والمقسمة
    const rewards = { exp: 0, limit: 0, money: 0, joincount: 0, gold: 0 }
    const rewardsMaterials = { potion: 0, iron: 0, wood: 0, rock: 0, string: 0 }
    const rewardsRPG = { sword: 0, umpan: 0, emas: 0, pancing: 0 }
    const rewardsFarm = { apel: 0, jeruk: 0, mangga: 0, pisang: 0 }

    // إعادة تعيين العدادات إذا لم يعد المستخدم موجوداً في نظام الفانتزي
    usuarioExistente = fantasyDB.find((u) => Object.keys(u)[0] === userId)
    if (!usuarioExistente) {
        user.fantasy_character = 0
        user.fantasy_character2 = 0
        user.fantasy_character3 = 0
        user.fantasy_character4 = 0
        user.fantasy_character5 = 0
    }

    // 1. إنجاز: تفعيل نظام التقييم لأول مرة
    usuarioExistente = fantasyDB.find((u) => Object.keys(u)[0] === userId && u[userId].fantasy)
    if (usuarioExistente && user.fantasy_character === 0) {
        fake = { contextInfo: { externalAdReply: { title: '🌟 إنجاز جديد 🌟', body: 'يمكنك الآن تقييم الشخصيات مجاناً ❤️', thumbnailUrl: 'https://i.imgur.com/vIH5SKp.jpg' } } }
        await conn.reply(m.chat, `\`\`\`تم فتح التحدي 🔓\`\`\`\n\n*تهانينا ${conn.getName(userId)}! يمكنك الآن البدء بتقييم الشخصيات والحصول على جوائز.*`, null, fake)
        user.fantasy_character++
    }

    // 2. إنجاز: شراء عدد معين من الشخصيات
    if (usuarioExistente) {
        const fantasyArray = usuarioExistente[userId].fantasy
        const conditionMet = [
            fantasyArray.length >= 5 && user.fantasy_character2 === 0,
            fantasyArray.length >= 10 && user.fantasy_character2 === 1,
            fantasyArray.length >= 20 && user.fantasy_character2 === 2,
            fantasyArray.length >= 50 && user.fantasy_character2 === 3
        ].some((c) => c)

        if (conditionMet) {
            logro = `\`\`\`تم فتح التحدي 🔓\`\`\`\n\n*${conn.getName(userId)} حصلت على مكافأة لجمع ${fantasyArray.length} شخصية!*\n\n🎁 *المكافآت (مستوى ${user.fantasy_character2 + 1}):*`
            for (const [reward] of Object.entries(rewards)) {
                let amount = Math.floor(Math.random() * (500 - 100 + 1) + 100) * (user.fantasy_character2 + 1)
                user[reward] += amount
                logro += `\n*${global.rpgshop.emoticon(reward)}* » \`\`\`${amount}\`\`\``
            }
            await conn.reply(m.chat, logro + '\n\n> تابع تقدمك باستخدام: *#fymy*', null, { contextInfo: { externalAdReply: { title: '🌟 مكافأة الجمع 🌟' } } })
            user.fantasy_character2++
        }
    }

    // 3. إنجاز: التفاعل بـ "أعجبني 👍"
    if (usuarioExistente) {
        const flowArray = usuarioExistente[userId].flow || []
        const likesCount = flowArray.filter((v) => v.like).length
        const conditionLikes = [likesCount === 10, likesCount === 50, likesCount === 100].some((c, i) => c && user.fantasy_character3 === i)

        if (conditionLikes) {
            logro = `\`\`\`تم فتح التحدي 🔓\`\`\`\n\n*مكافأة ${likesCount} تقييم إيجابي 👍*\n\n🎁 *الجوائز:*`
            for (const [reward] of Object.entries(rewardsMaterials)) {
                let amount = Math.floor(Math.random() * (20 - 5 + 1) + 5) * (user.fantasy_character3 + 1)
                user[reward] += amount
                logro += `\n*${global.rpgshop.emoticon(reward)}* » \`\`\`${amount}\`\`\``
            }
            await conn.reply(m.chat, logro, m)
            user.fantasy_character3++
        }
    }

    // 4. إنجاز: التفاعل بـ "أحببته ❤️"
    if (usuarioExistente) {
        const flowArray = usuarioExistente[userId].flow || []
        const superlikesCount = flowArray.filter((v) => v.superlike).length
        const conditionSuper = [superlikesCount === 5, superlikesCount === 25, superlikesCount === 50].some((c, i) => c && user.fantasy_character4 === i)

        if (conditionSuper) {
            logro = `\`\`\`تم فتح التحدي 🔓\`\`\`\n\n*مكافأة ${superlikesCount} تقييم بـ "أحببته" ❤️*\n\n🎁 *الجوائز النادرة:*`
            for (const [reward] of Object.entries(rewardsRPG)) {
                let amount = Math.floor(Math.random() * (10 - 2 + 1) + 2) * (user.fantasy_character4 + 1)
                user[reward] += amount
                logro += `\n*${global.rpgshop.emoticon(reward)}* » \`\`\`${amount}\`\`\``
            }
            await conn.reply(m.chat, logro, m)
            user.fantasy_character4++
        }
    }
}

export default handler
