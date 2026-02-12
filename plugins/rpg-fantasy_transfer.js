import fetch from 'node-fetch'
import fs from 'fs'

const fantasyDBPath = './fantasy.json'
let fantasyDB = []
let handler = async (m, { text, usedPrefix, command, conn }) => {
    let userId = m.sender
    
    // التحقق من وجود قاعدة البيانات
    if (fs.existsSync(fantasyDBPath)) {
        fantasyDB = JSON.parse(fs.readFileSync(fantasyDBPath, 'utf8'))
    } else {
        return conn.reply(m.chat, `*⚠️ يجب أن تملك شخصية واحدة على الأقل للتحويل. استخدم: ${usedPrefix}fy*`, m)
    }

    let user, character
    // التحقق إذا كان المستخدم يحاول التحويل لنفسه
    if (m.quoted && userId === m.quoted.sender) {
        return conn.reply(m.chat, '> *⚠️ لا يمكنك تحويل شخصية لنفسك يا ذكي!* 🧐', m)
    }

    // منطق تحديد المستلم والشخصية (عن طريق الرد أو الكتابة)
    if (m.quoted && m.quoted.sender && text) {
        user = m.quoted.sender
        character = text.trim()
    } else if (text) {
        let [userText, characterText] = text.split(/[|,&\/\\]+/).map((v) => v.trim())
        if (!userText || !characterText) {
            return conn.reply(m.chat, `*⚠️ تنسيق خاطئ! استخدم:* \n\`${usedPrefix + command} @المستخدم | اسم الشخصية\`\n\n*مثال:* \n\`${usedPrefix + command} @DEMONIO | غوكو\``, m)
        }
        user = userText.replace(/[^\d]/g, '') + '@s.whatsapp.net'
        character = characterText
    } else {
        return conn.reply(m.chat, `*💡 كيف تحول شخصية؟*\n1️⃣ رد على رسالة الشخص بـ اسم الشخصية.\n2️⃣ أو اكتب: \`${usedPrefix + command} @المستخدم | اسم الشخصية\`\n\n> لمعرفة ممتلكاتك استخدم: *${usedPrefix}fymy*`, m)
    }

    let senderIndex = fantasyDB.findIndex((obj) => obj.hasOwnProperty(userId))
    if (senderIndex == -1) return m.reply(`*❌ أنت لا تملك أي شخصيات لتحويلها!*`)

    let recipientIndex = fantasyDB.findIndex((obj) => obj.hasOwnProperty(user))
    if (recipientIndex == -1) return m.reply(`*⚠️ المستخدم @${user.split('@')[0]} لا يملك حساب فانتزي بعد. يجب أن يشتري شخصية واحدة على الأقل ليتمكن من استلام التحويلات.*`)

    let senderData = fantasyDB[senderIndex][userId]
    let characterIndex = senderData.fantasy.findIndex((obj) => obj.name == character || obj.id == character)
    
    if (characterIndex == -1) return m.reply(`*❌ لم نجد شخصية باسم "${character}" في ممتلكاتك. تأكد من الاسم أو الكود.*`)

    // رسالة التأكيد المعربة
    let id_message
    let characterName = senderData.fantasy[characterIndex].name
    let confirmationMsg = `
╭━━〔 🔄 *تأكيد التحويل* 〕━━⬣
┃ 👤 *إلى:* @${user.split('@')[0]}
┃ 🎴 *الشخصية:* ${characterName}
┃ ⚠️ *تنبيه:* ستنتقل ملكية الشخصية بالكامل
┃ ولا يمكنك التراجع بعد التأكيد.
╰━━━━━━━━━━━━━━━━━━⬣

> *رد بـ "نعم" للمتابعة أو "لا" للإلغاء.*`.trim()

    id_message = (await conn.reply(m.chat, confirmationMsg, m, { mentions: [user] })).key.id

    // التعامل مع رد التأكيد
    handler.before = async (m) => {
        if (!m.quoted || m.quoted.id !== id_message) return
        
        if (['نعم', 'yes', 'si'].includes(m.text.toLowerCase())) {
            let receiverData = fantasyDB[recipientIndex][user]
            let transferredChar = senderData.fantasy[characterIndex]

            // نقل البيانات
            receiverData.fantasy.push(transferredChar)
            senderData.fantasy.splice(characterIndex, 1)

            // تحديث السجلات (Records)
            senderData.record[0].total_character_transfer += 1
            senderData.record[0].total_purchased -= 1
            receiverData.record[0].total_purchased += 1

            fs.writeFileSync(fantasyDBPath, JSON.stringify(fantasyDB, null, 2), 'utf8')
            
            return conn.reply(m.chat, `*✅ تم التحويل بنجاح!*\n\nالشخصية *"${characterName}"* أصبحت الآن ملكاً لـ @${user.split('@')[0]}`, m, { mentions: [user] })
        }

        if (['لا', 'no'].includes(m.text.toLowerCase())) {
            return m.reply('*✋ تم إلغاء عملية التحويل.*')
        }
    }
}

handler.command = /^(تحويل|fytransfer|fyentregar|fytr)$/i
export default handler
