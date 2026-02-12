import util from 'util'
import path from 'path'

let handler = async (m, { conn, groupMetadata, command, text, usedPrefix }) => {
    // التحقق من تفعيل الألعاب في المجموعة
    if (!global.db.data.chats[m.chat].game && !m.fromMe) 
        throw `⚠️ *الألعاب معطلة في هذه المجموعة!* \nاستخدم: *${usedPrefix}on games* لتفعيلها.`

    try {
        let ps = groupMetadata.participants.map(v => v.id)
        let a = ps.getRandom()
        let b = ps.getRandom()
        let c = ps.getRandom()
        let d = ps.getRandom()
        let e = ps.getRandom()
        let f = ps.getRandom()
        let g = ps.getRandom()
        let h = ps.getRandom()
        let i = ps.getRandom()
        let j = ps.getRandom()
        
        let toM = (a) => '@' + a.split('@')[0]

        // --- [ 1. أوامر التفاعل العشوائي ] ---
        if (/^(amistad|amigorandom)$/i.test(command)) {
            let msg = `🤝 *مقترح صداقة جديد*\n\nيا ${toM(a)}، تواصل مع ${toM(b)} في الخاص لعلكم تصبحون أصدقاء مقربين! 😉`
            return conn.reply(m.chat, msg, m, { mentions: [a, b] })
        }

        if (/^(formarpareja|formarparejas)$/i.test(command)) {
            let msg = `💍 *لقد حان الوقت!* \nيا ${toM(a)}، أعلن زواجك من ${toM(b)}.. أنتما ثنائي رائع حقاً! ❤️‍🔥`
            return conn.reply(m.chat, msg, m, { mentions: [a, b] })
        }

        // --- [ 2. محلل الشخصية ] ---
        if (command == 'personalidad') {
            if (!text) return m.reply('❌ أدخل اسماً لتحليله!')
            let p = `┏━━°❀❬ *تحليل الشخصية* ❭❀°━━┓
┃• *الاسم*: ${text}
┃• *الأخلاق*: ${Math.floor(Math.random() * 100)}%
┃• *الذكاء*: ${Math.floor(Math.random() * 100)}%
┃• *الشجاعة*: ${Math.floor(Math.random() * 100)}%
┃• *النوع*: ${['قلب طيب', 'متكبر', 'كريم', 'خجول', 'أسطوري', 'شخص عادي', 'زعيم'].getRandom()}
┃• *الحالة*: ${['دائماً مشغول', 'يحب الأكل', 'مدمن واتساب', 'أسطورة المجموعة'].getRandom()}
┗━━━━━━━━━━━━━━━━━⬣`
            return m.reply(p)
        }

        // --- [ 3. أوامر التوب 10 (تعريب فخم) ] ---
        if (command == 'topgays') {
            let top = `🌈 *قائمة الـ 10 المثليين في المجموعة* 🌈\n\n1. 🏳️‍🌈 ${toM(a)}\n2. 🏳️‍🌈 ${toM(b)}\n3. 🏳️‍🌈 ${toM(c)}\n4. 🏳️‍🌈 ${toM(d)}\n5. 🏳️‍🌈 ${toM(e)}\n6. 🏳️‍🌈 ${toM(f)}\n7. 🏳️‍🌈 ${toM(g)}\n8. 🏳️‍🌈 ${toM(h)}\n9. 🏳️‍🌈 ${toM(i)}\n10. 🏳️‍🌈 ${toM(j)}`
            return conn.reply(m.chat, top, m, { mentions: [a, b, c, d, e, f, g, h, i, j] })
        }

        if (command == 'topotakus') {
            let top = `🌸 *أكبر 10 أوتاكو في المجموعة* 🌸\n\n1. 💮 ${toM(a)}\n2. 🌷 ${toM(b)}\n3. 💮 ${toM(c)}\n4. 🌷 ${toM(d)}\n5. 💮 ${toM(e)}\n6. 🌷 ${toM(f)}\n7. 💮 ${toM(g)}\n8. 🌷 ${toM(h)}\n9. 💮 ${toM(i)}\n10. 🌷 ${toM(j)}`
            return conn.reply(m.chat, top, m, { mentions: ps })
        }

        if (command == 'toplindos') {
            let top = `✨ *أجمل 10 أعضاء في المجموعة* ✨\n\n1. 🔥 ${toM(a)}\n2. 💎 ${toM(b)}\n3. 🔥 ${toM(c)}\n4. 💎 ${toM(d)}\n5. 🔥 ${toM(e)}\n6. 💎 ${toM(f)}\n7. 🔥 ${toM(g)}\n8. 💎 ${toM(h)}\n9. 🔥 ${toM(i)}\n10. 💎 ${toM(j)}`
            return conn.reply(m.chat, top, m, { mentions: ps })
        }

        // --- [ 4. لعبة الحظ (Ruleta) ] ---
        if (/^(ruleta|suerte)$/i.test(command)) {
            let user = global.db.data.users[m.sender]
            if (new Date() - user.lastRuleta < 3600000) return m.reply(`⏰ انتظر ${msToTime(user.lastRuleta + 3600000 - new Date())} للعب مجدداً!`)
            
            let prize = ['XP', '💎', 'LOSE'].getRandom()
            let amount = Math.floor(Math.random() * 500)
            user.lastRuleta = new Date() * 1
            
            if (prize == 'XP') {
                user.exp += amount
                return m.reply(`🎰 *مبروك!* حصلت على ${amount} من الخبرة (XP).`)
            } else if (prize == '💎') {
                user.limit += 10
                return m.reply(`🎰 *رائع!* حصلت على 10 ماسات إضافية.`)
            } else {
                user.exp -= amount
                return m.reply(`🎰 *للأسف!* خسرت ${amount} XP في الرهان.`)
            }
        }

        // --- [ 5. القرعة الذكية (Sorteo) ] ---
        if (command == 'sorteo') {
            let winner = ps.getRandom()
            let loading = `*جاري سحب القرعة...* 🎰`
            let { key } = await conn.sendMessage(m.chat, { text: loading })
            await new Promise(r => setTimeout(r, 2000))
            
            let result = `🥳 *الـفـائـز بـالـقـرعـة:* \n\nمبروك يا ${toM(winner)}! لقد فزت معنا اليوم! 🎉`
            return conn.sendMessage(m.chat, { text: result, mentions: [winner], edit: key })
        }

        // --- [ 6. مقياس الحب (Love Test) ] ---
        if (command == 'love') {
            if (!text) return m.reply('❌ منشن شخصاً أو اكتب اسماً لقياس الحب!')
            let lovePerc = Math.floor(Math.random() * 100)
            let msg = `❤️ *مقياس الحب* ❤️\n\nنسبة الحب بينك وبين *${text}* هي: *${lovePerc}%*`
            return m.reply(msg)
        }

        // --- [ 7. برامج الدوكس الوهمي (Doxxeo) ] ---
        if (/^doxxe?o|doxxe?ar$/i.test(command)) {
            if (!m.mentionedJid[0] && !text) return m.reply('❌ منشن الضحية!')
            let target = m.mentionedJid[0] ? toM(m.mentionedJid[0]) : text
            let { key } = await conn.sendMessage(m.chat, { text: `📡 *جاري اختراق نظام ${target}...*` })
            await new Promise(r => setTimeout(r, 1500))
            await conn.sendMessage(m.chat, { text: `🔓 *تم سحب البيانات بنسبة 60%...*`, edit: key })
            await new Promise(r => setTimeout(r, 1500))
            
            let data = `✅ *تم الاختراق بنجاح!*
📍 *IP*: 192.${Math.floor(Math.random()*255)}.1.1
🛰️ *الموقع*: ${['الجزائر', 'مصر', 'السعودية', 'المغرب'].getRandom()}
📱 *الجهاز*: iPhone 15 Pro Max
🔋 *البطارية*: 12%`
            return conn.sendMessage(m.chat, { text: data, edit: key })
        }

    } catch (e) {
        console.error(e)
    }
}

handler.help = ['ألعاب_تفاعلية']
handler.tags = ['fun']
handler.command = /^(amistad|amigorandom|formarpareja|personalidad|topgays|topotakus|toplindos|ruleta|suerte|sorteo|love|doxxeo|doxxear|doxeo)$/i
handler.group = true
handler.register = true

export default handler

function msToTime(duration) {
    let minutes = Math.floor((duration / (1000 * 60)) % 60)
    let seconds = Math.floor((duration / 1000) % 60)
    return `${minutes} دقيقة و ${seconds} ثانية`
}
