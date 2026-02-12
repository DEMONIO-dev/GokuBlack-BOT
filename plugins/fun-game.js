import TicTacToe from '../lib/tictactoe.js'

let timeout = 60000
let poin = 600
let poin_lose = -100

// تعريف أوضاع العمليات الحسابية
let modes = {
    noob: [-3, 3, -3, 3, '+-', 15000, 30],
    easy: [-10, 10, -10, 10, '*/+-', 20000, 50],
    medium: [-40, 40, -20, 20, '*/+-', 30000, 200],
    hard: [-100, 100, -70, 70, '*/+-', 40000, 500],
    extreme: [-999999, 999999, -999999, 999999, '*/', 40000, 2500],
    impossible: [-99999999999, 99999999999, -99999999999, 999999999999, '*/', 50000, 5500]
}

let handler = async (m, { conn, text, command, usedPrefix, args }) => {
    conn.game = conn.game ? conn.game : {}
    let user = global.db.data.users[m.sender]

    // 1️⃣ --- لعبة حجر ورقة مقص (PPT / PVP) ---
    if (/^(ppt|suit|pvp)$/i.test(command)) {
        let choices = ['حجر', 'ورقة', 'مقص']
        if (!args[0] && !m.mentionedJid[0]) return m.reply(`🥊 *اختر حجر أو ورقة أو مقص، أو تحدى صديق بالمنشن!*`)
        
        if (!m.mentionedJid[0]) {
            let botChoice = choices[Math.floor(Math.random() * 3)]
            let userChoice = args[0].toLowerCase()
            if (!choices.includes(userChoice)) return m.reply(`❌ *الخيارات المتاحة فقط: حجر، ورقة، مقص*`)
            
            let status = (userChoice === botChoice) ? '🤝 تعادل' : 
                         ((userChoice === 'حجر' && botChoice === 'مقص') || (userChoice === 'ورقة' && botChoice === 'حجر') || (userChoice === 'مقص' && botChoice === 'ورقة')) ? '🎉 فوز' : '🤡 خسارة'
            
            return m.reply(`╭━━━[ 🥊 *GOKU GAME* ]━━━⬣\n┃ 👤 أنت: ${userChoice}\n┃ 🤖 البوت: ${botChoice}\n┃ ✨ النتيجة: ${status}\n╰━━━━━━━━━━━━━━━⬣`)
        }
    }

    // 2️⃣ --- نظام الرهان المطور (SLOTS) ---
    if (/^(slot|apostar|slot[1-3])$/i.test(command)) {
        let apuesta = parseInt(args[0])
        if (!apuesta || isNaN(apuesta) || apuesta < 10) return m.reply(`🎰 *حدد مبلغ الرهان (أقل شيء 10)!*\nمثال: ${usedPrefix + command} 50`)
        if (user.exp < apuesta) return m.reply(`❌ *رصيد XP الخاص بك غير كافٍ!*`)

        let emojis = ['⚡', '💎', '🔥']
        let a = Math.floor(Math.random() * emojis.length)
        let b = Math.floor(Math.random() * emojis.length)
        let c = Math.floor(Math.random() * emojis.length)
        
        let win = (a === b && b === c)
        let semi = (a === b || a === c || b === c)
        let resultExp = win ? apuesta * 3 : semi ? 50 : -apuesta
        user.exp += resultExp

        let { key } = await conn.sendMessage(m.chat, { text: '🎰 *جاري تدوير الماكينة...*' })
        await new Promise(r => setTimeout(r, 1000))

        return conn.sendMessage(m.chat, {
            text: `🎰 | *الـحـظ* | 🎰\n────────\n${emojis[a]} : ${emojis[b]} : ${emojis[c]}\n────────\n${win ? '✨ فوز ساحق!' : semi ? '🙀 قريب جداً!' : '😿 خسرت الرهان'}\n💰 الربح/الخسارة: ${resultExp} XP`,
            edit: key
        })
    }

    // 3️⃣ --- لعبة X O (TicTacToe) ---
    if (/^(ttt|tictactoe|xo)$/i.test(command)) {
        if (Object.values(conn.game).find(r => r.id.startsWith('tictactoe') && [r.game.playerX, r.game.playerO].includes(m.sender)))
            return m.reply('❌ *أنت في مباراة بالفعل! أرسل "salir" للانسحاب.*')
        
        if (!text) return m.reply(`🎮 *أدخل اسماً للغرفة!*\nمثال: ${usedPrefix + command} غرفة_الرعب`)
        
        let room = Object.values(conn.game).find(r => r.state === 'WAITING' && r.name === text)
        if (room) {
            room.o = m.chat
            room.game.playerO = m.sender
            room.state = 'PLAYING'
            let str = `🎮 *بدأت المباراة!* \n❎: @${room.game.playerX.split`@`[0]}\n⭕: @${room.game.playerO.split`@`[0]}\n\nأرسل رقماً من 1-9 للعب!`
            return conn.reply(m.chat, str, m, { mentions: [room.game.playerX, room.game.playerO] })
        } else {
            conn.game['tictactoe-' + Date.now()] = {
                id: 'tictactoe-' + Date.now(),
                x: m.chat, game: new TicTacToe(m.sender, 'o'),
                state: 'WAITING', name: text
            }
            return m.reply(`⌛ *في انتظار اللاعب الثاني للغرفة: ${text}...*`)
        }
    }

    // 4️⃣ --- تحدي الرياضيات (Math) ---
    if (/^(math|matemáticas)$/i.test(command)) {
        let mode = args[0]?.toLowerCase() || 'easy'
        if (!(mode in modes)) return m.reply(`✨ *اختر الصعوبة:*\n${Object.keys(modes).join(' | ')}`)
        
        let math = genMath(mode)
        global.math = global.math ? global.math : {}
        global.math[m.chat] = [
            await m.reply(`🧮 *حل المسألة التالية:*\n\n*${math.str} = ?*\n\n⏳ الوقت: ${(math.time / 1000).toFixed(0)} ثانية\n🏆 الجائزة: ${math.bonus} XP`),
            math, 4,
            setTimeout(() => {
                if (global.math[m.chat]) {
                    conn.reply(m.chat, `⏰ *انتهى الوقت!* النتيجة هي: *${math.result}*`, global.math[m.chat][0])
                    delete global.math[m.chat]
                }
            }, math.time)
        ]
    }
}

handler.help = ['ألعاب']
handler.tags = ['game']
handler.command = /^(ppt|suit|pvp|slot|slot1|slot2|slot3|ttt|tictactoe|xo|math|matemáticas|apostar)$/i
handler.register = true

export default handler

// دالت مساعدة
function genMath(mode) {
    let [a1, a2, b1, b2, ops, time, bonus] = modes[mode]
    let a = Math.floor(Math.random() * (a2 - a1)) + a1
    let b = Math.floor(Math.random() * (b2 - b1)) + b1
    let op = ops[Math.floor(Math.random() * ops.length)]
    let result = eval(`${a} ${op === 'x' ? '*' : op === '÷' ? '/' : op} ${b}`)
    return { str: `${a} ${op} ${b}`, result, time, bonus }
}
