global.math = global.math ? global.math : {}

let handler = async (m, { conn }) => {
    let id = m.chat
    
    // التحقق من أن المستخدم يرد على رسالة البوت (سؤال الرياضيات)
    if (!m.quoted || m.quoted.sender != conn.user.jid || !m.quoted.text) return
    if (!/ما هي نتيجة|result of/i.test(m.quoted.text)) return
    
    // إذا لم تكن هناك لعبة جارية في هذه الدردشة
    if (!(id in global.math)) {
        return conn.reply(m.chat, `⚠️ *تمت الإجابة على هذا السؤال بالفعل أو انتهى وقته!*`, m)
    }

    // التأكد أن الرد على نفس السؤال الحالي
    if (m.quoted.id == global.math[id][0].id) {
        let math = global.math[id][1]
        let user = global.db.data.users[m.sender]
        
        // إذا كانت الإجابة صحيحة
        if (m.text == math.result) {
            let bonusExp = math.bonus
            let bonusMoney = 500 // مكافأة ثابتة من عملة البوت
            user.exp += bonusExp
            user.money += bonusMoney
            
            let successMsg = `🌟 *إجابة صحيحة يا بطل!* 🌟\n━━━━━━━━━━━━━━━━━━━━\n`
            successMsg += `🏆 *لقد فزت بـ:* ${bonusExp} XP\n`
            successMsg += `🎁 *مكافأة إضافية:* 500 GokuCoins\n`
            successMsg += `💰 *رصيدك الحالي:* ${user.money} عملة\n━━━━━━━━━━━━━━━━━━━━\n`
            successMsg += `استمر في اللعب لتصبح الأقوى! 🔥`
            
            conn.reply(m.chat, successMsg, m)
            
            clearTimeout(global.math[id][3])
            delete global.math[id]
            
        } else {
            // إذا كانت الإجابة خاطئة، يتم خصم المحاولات
            if (--global.math[id][2] <= 0) {
                let failMsg = `💀 *انتهت محاولاتك!*\n\nالنتيجة الصحيحة كانت: *${math.result}*\n━━━━━━━━━━━━━━━━━━━━\nحظاً موفقاً في المرة القادمة!`
                conn.reply(m.chat, failMsg, m)
                
                clearTimeout(global.math[id][3])
                delete global.math[id]
            } else {
                // تنبيه المستخدم بعدد المحاولات المتبقية
                conn.reply(m.chat, `❌ *إجابة خاطئة!*\n\nلا زال لديك *${global.math[id][2]}* محاولات أخرى. ركز جيداً! 🧐`, m)
            }
        }
    }
}

// هذا الفلتر يسمح للبوت باستقبال الأرقام فقط كإجابات
handler.customPrefix = /^-?[0-9]+(\.[0-9]+)?$/
handler.command = new RegExp()

export default handler
