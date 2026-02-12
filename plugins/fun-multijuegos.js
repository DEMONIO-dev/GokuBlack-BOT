import { xpRange } from '../lib/levelling.js'
import { performance } from 'perf_hooks'

let handler = async (m, { conn, usedPrefix, command, text }) => {
    // التحقق من تفعيل الألعاب
    if (!global.db.data.chats[m.chat].game && !m.fromMe) 
        throw `⚠️ *الألعاب معطلة هنا!* استخدم: *${usedPrefix}on games*`

    let { exp, limit, level, money, role } = global.db.data.users[m.sender]
    let { min, xp, max } = xpRange(level, global.multiplier)
    let name = conn.getName(m.sender)

    // إعدادات الوقت والتاريخ
    let d = new Date(new Date() + 3600000)
    let locale = 'ar'
    let time = d.toLocaleTimeString(locale, { hour: 'numeric', minute: 'numeric', second: 'numeric' })
    let uptime = process.uptime() * 1000
    let muptime = clockString(uptime)

    // --- [ أمر محرك الألعاب العشوائي ] ---
    if (command == 'juegos' || command == 'juego') {
        // منح مكافأة بسيطة لتصفح الألعاب
        global.db.data.users[m.sender].money += 10
        
        // مصفوفة الألعاب المتاحة (التي دمجناها سابقاً)
        let listJuegos = [
            `${usedPrefix}topgays`, `${usedPrefix}topotakus`, `${usedPrefix}love @tag`, 
            `${usedPrefix}doxxeo @tag`, `${usedPrefix}personalidad`, `${usedPrefix}formarpareja`,
            `${usedPrefix}suerte`, `${usedPrefix}sorteo`, `${usedPrefix}pregunta هل أنا فخم؟`
        ]
        
        let game1 = listJuegos.getRandom()
        let game2 = listJuegos.getRandom()
        let game3 = listJuegos.getRandom()
        
        let emojis = ['🎮', '🕹️', '🎲', '🎰', '🎯', '🧩', '👾', '🥊']
        
        let menuBusca = `
⚡ *مرحباً بك في ألعاب ${global.botname}* ⚡
━━━━━━━━━━━━━━━━━━━━
👤 *اللاعب:* ${name}
💰 *الرصيد:* ${money} GokuCoins
⭐ *المستوى:* ${level}
━━━━━━━━━━━━━━━━━━━━
اختر تحدياً من التحديات العشوائية أدناه:

1️⃣ ${emojis.getRandom()} *اللعبة الأولى:*
   - اكتب: *${game1}*

2️⃣ ${emojis.getRandom()} *اللعبة الثانية:*
   - اكتب: *${game2}*

3️⃣ ${emojis.getRandom()} *اللعبة الثالثة:*
   - اكتب: *${game3}*

💡 *نصيحة:* كلما لعبت أكثر، زادت نقاط الـ XP الخاصة بك!
━━━━━━━━━━━━━━━━━━━━
استخدم *${usedPrefix}multijuegos* لعرض القائمة الكاملة.`.trim()

        return conn.reply(m.chat, menuBusca, m)
    }

    // --- [ أمر قائمة المعلومات والألعاب ] ---
    if (command == 'multijuegos') {
        let info = `
⭐ *إحصائيات المقاتل ${name}* ⭐
━━━━━━━━━━━━━━━━━━━━
📊 *المستوى:* ${level} [${exp - min}/${xp}]
🏆 *الرتبة:* ${role}
💎 *الماس:* ${limit}
💰 *الذهب:* ${money}
⏰ *وقت التشغيل:* ${muptime}
━━━━━━━━━━━━━━━━━━━━
📌 *الأوامر المتوفرة:*
• ${usedPrefix}topgays (توب 10 شواذ)
• ${usedPrefix}topotakus (توب 10 أوتاكو)
• ${usedPrefix}toplindos (توب 10 جميلين)
• ${usedPrefix}love (مقياس الحب)
• ${usedPrefix}doxxeo (اختراق وهمي)
• ${usedPrefix}suerte (لعبة الحظ)
• ${usedPrefix}sorteo (قرعة المجموعة)
• ${usedPrefix}personalidad (تحليل الشخصية)
━━━━━━━━━━━━━━━━━━━━
*GOKU BLACK BOT MD* 🥊🔥`.trim()
        
        return conn.reply(m.chat, info, m)
    }
}

handler.help = ['juegos', 'multijuegos']
handler.tags = ['games']
handler.command = ['juegos', 'juego', 'multijuegos']
handler.group = true
handler.register = true

export default handler

function clockString(ms) {
    let h = isNaN(ms) ? '--' : Math.floor(ms / 3600000)
    let m = isNaN(ms) ? '--' : Math.floor(ms / 60000) % 60
    let s = isNaN(ms) ? '--' : Math.floor(ms / 1000) % 60
    return [h, m, s].map(v => v.toString().padStart(2, 0)).join(':')
}
