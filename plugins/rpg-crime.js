let crime = 500
let diamante = 10

const handler = async (m, {conn, usedPrefix, command, groupMetadata, participants, isPrems}) => {
    let user = global.db.data.users[m.sender]
    const date = user.crime + 3600000 // مدة الانتظار: ساعة واحدة
    
    // التحقق من وقت الراحة (الهروب من الشرطة)
    if (new Date() - user.crime < 3600000) {
        return m.reply(`『🚓』*الشرطة تراقب المنطقة حالياً!* \n\nلا يمكنك القيام بجريمة أخرى الآن، عد بعد: *${msToTime(date - new Date())}*`)
    }

    try {
        let ps = groupMetadata.participants.map((v) => v.id)
        let randow = ps.getRandom() // اختيار ضحية عشوائية من الجروب
        
        const exp = Math.floor(Math.random() * 9000)
        const diamond = Math.floor(Math.random() * 150)
        const money = Math.floor(Math.random() * 9000)

        let or = ['win_exp', 'lose_exp', 'win_all', 'lose_all', 'rob_user']
        let result = or.getRandom()
        
        user.crime = new Date() * 1 // تحديث وقت الجريمة

        switch (result) {
            case 'win_exp':
                user.exp += exp
                return m.reply(`《💰》*${pickRandom(global.robar)}* \n\n➕ *${exp}* خبرة (XP)`)

            case 'lose_exp':
                user.exp -= exp
                return m.reply(`《🚓》*${pickRandom(global.robmal)}* \n\n➖ *${exp}* خبرة (XP)`)

            case 'win_all':
                user.limit += diamond
                user.money += money
                return m.reply(`《💰》*${pickRandom(global.robar)}*\n\n💎 *+${diamond}* ألماس\n🪙 *+${money}* عملات`)

            case 'lose_all':
                user.limit -= diamond
                user.money -= money
                return m.reply(`《🚓》*${pickRandom(global.robmal)}*\n\n💎 *-${diamond}* ألماس\n🪙 *-${money}* عملات`)

            case 'rob_user':
                if (user.exp < crime) return m.reply(`《💰》*لقد سرقت بنكاً صغيراً وحصلت على:* ${exp} XP`)
                global.db.data.users[randow].exp -= exp
                user.exp += exp
                return conn.reply(m.chat, `《💰》*يا لك من مجرم محترف!* \n\nلقد قمت بسلب @${randow.split('@')[0]} كمية قدرها *${exp}* XP وأضفتها لرصيدك.`, m, {contextInfo: {mentionedJid: [randow]}})
        }

    } catch (e) {
        console.log(e)
    }
}

handler.help = ['crime']
handler.tags = ['xp']
handler.command = /^(crime|جريمة|سرقة)$/i
handler.register = true
handler.group = true

export default handler

function msToTime(duration) {
    let minutes = Math.floor((duration / (1000 * 60)) % 60)
    let hours = Math.floor((duration / (1000 * 60 * 60)) % 24)
    return `${hours} ساعة و ${minutes} دقيقة`
}

function pickRandom(list) {
    return list[Math.floor(list.length * Math.random())]
}

// نصوص النجاح معربة
global.robar = [
    'لقد سطوت على بنك مركزي وحصلت على:',
    'قمت بتهديد زعيم المافيا وحصلت على فدية:',
    'كادت الشرطة أن تمسك بك لكنك فررت بـ:',
    'لقد بعت معلومات سرية لمنظمة غامضة وقبضت:',
    'تسللت إلى قصر الحاكم وسرقت خزنة بها:',
    'قمت بتهريب بضاعة ثمينة وحصلت على عمولة:',
    'اخترقت حسابات بنكية مشفرة وحولت لنفسك:',
    'لقد نفذت عملية سطو مسلح ناجحة بـ:'
]

// نصوص الفشل معربة
global.robmal = [
    'لقد كشفتك كاميرات المراقبة! غرامة قدرها:',
    'وشى بك شريكك للشرطة، خسرت:',
    'تعطلت سيارة الهروب وأمسكت بك القوات، صودر منك:',
    'وقعت في فخ نصبه لك المحققون، فقدت:',
    'لقد أطلقت صفارات الإنذار وهربت تاركاً خلفك:',
    'أثناء محاولة السرقة، سقطت محفظتك وفقدت:'
]
