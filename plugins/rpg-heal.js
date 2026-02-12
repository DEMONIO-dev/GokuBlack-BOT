import { join } from 'path'
import { promises } from 'fs'

let handler = async (m, { conn, args, usedPrefix, __dirname }) => {
    let user = global.db.data.users[m.sender]
    let imgr = flaaa.getRandom() // تأكد أن flaaa معرف عالمياً في بوتك

    // إذا كانت الصحة ممتلئة بالفعل
    if (user.health >= 100) {
        return conn.sendMessage(m.chat, {
            image: { url: imgr + 'HEALTH FULL' },
            caption: `❤️ *صحتك ممتلئة بالفعل يا ${conn.getName(m.sender)}!*\n\n*📊 مستوى الصحة:* \`[ ${user.health}/100 ]\`\n\n> يمكنك الذهاب للمغامرة الآن!`,
            footer: 'GOKU BLACK BOT MD',
            buttons: [
                { buttonId: `${usedPrefix}adventure`, buttonText: { displayText: '🏕️ مغامرة' }, type: 1 }
            ],
            headerType: 4
        }, { quoted: m })
    }

    // حساب كمية العلاج المطلوبة
    const heal = 40 + (user.cat * 4) // القطة تزيد من قوة العلاج
    let count = Math.max(1, Math.min(Number.MAX_SAFE_INTEGER, (isNumber(args[0]) && parseInt(args[0])) || Math.round((100 - user.health) / heal))) * 1

    // إذا لم يكن لدى المستخدم جرعات كافية
    if (user.potion < count) {
        let missing = count - user.potion
        return conn.sendMessage(m.chat, {
            image: { url: imgr + 'NO POTIONS' },
            caption: `❌ *لا تملك جرعات كافية!*

*⚠️ تحتاج إلى:* \`${missing}\` جرعة شفاء 🥤
*❤️ صحتك الحالية:* \`[ ${user.health}/100 ]\`
*🥤 جرعاتك:* \`${user.potion}\`

> يمكنك شراء الجرعات من المتجر أو طلبها من صديق.`,
            footer: 'GOKU BLACK BOT MD',
            buttons: [
                { buttonId: `${usedPrefix}buy potion ${missing}`, buttonText: { displayText: '🛒 شراء الجرعات' }, type: 1 },
                { buttonId: `${usedPrefix}transfer potion ${missing} @صديق`, buttonText: { displayText: '🤝 طلب مساعدة' }, type: 1 }
            ],
            headerType: 4
        }, { quoted: m })
    }

    // تنفيذ عملية الشفاء
    user.potion -= count * 1
    user.health += heal * count
    if (user.health > 100) user.health = 100 // ضمان عدم تجاوز 100

    // رسالة نجاح الشفاء
    conn.sendMessage(m.chat, {
        image: { url: imgr + 'HEALED' },
        caption: `✅ *تم استعادة الصحة بنجاح!*

*🥤 الجرعات المستخدمة:* \`${count}\`
*❤️ الصحة الآن:* \`[ ${user.health}/100 ]\`

> أنت الآن مستعد للقتال من جديد يا بطل!`,
        footer: 'GOKU BLACK BOT MD',
        buttons: [
            { buttonId: `${usedPrefix}adventure`, buttonText: { displayText: '🏕️ اذهب للمغامرة' }, type: 1 }
        ],
        headerType: 4
    }, { quoted: m })
}

handler.help = ['heal']
handler.tags = ['rpg']
handler.command = /^(heal|curar|علاج|شفاء)$/i
handler.register = true
export default handler

function isNumber(number) {
    if (!number) return number
    number = parseInt(number)
    return typeof number == 'number' && !isNaN(number)
}
