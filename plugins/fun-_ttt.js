import { format } from 'util'
let debugMode = !1

let handler = (m) => m
handler.before = async function (m, { conn }) {
    let ok
    let isWin = !1
    let isTie = !1
    let isSurrender = !1
    this.game = this.game ? this.game : {}
    
    // البحث عن غرفة اللعبة النشطة للمستخدم
    let room = Object.values(this.game).find(
        (room) =>
            room.id &&
            room.game &&
            room.state &&
            room.id.startsWith('tictactoe') &&
            [room.game.playerX, room.game.playerO].includes(m.sender) &&
            room.state == 'PLAYING'
    )

    if (room) {
        // التحقق من المدخلات (أرقام من 1-9 أو كلمة انسحاب)
        if (!/^([1-9]|انسحاب|استسلم|out|surrender)$/i.test(m.text)) return !0
        
        isSurrender = !/^[1-9]$/.test(m.text)
        
        // التحقق من دور اللاعب
        if (m.sender !== room.game.currentTurn) {
            if (!isSurrender) return !0
        }

        // تنفيذ الحركة
        if (!isSurrender && 1 > (ok = room.game.turn(m.sender === room.game.playerO, parseInt(m.text) - 1))) {
            m.reply(
                {
                    '-3': '🥊 انتهت اللعبة بالفعل!',
                    '-2': '❌ حركة غير صالحة',
                    '-1': '🚫 موقع غير صالح',
                    0: '🚫 الموقع مشغول'
                }[ok]
            )
            return !0
        }

        if (m.sender === room.game.winner) isWin = true
        else if (room.game.board === 511) isTie = true
        
        // رسم اللوحة بالإيموجي
        let arr = room.game.render().map((v) => {
            return {
                X: '❎',
                O: '⭕',
                1: '1️⃣',
                2: '2️⃣',
                3: '3️⃣',
                4: '4️⃣',
                5: '5️⃣',
                6: '6️⃣',
                7: '7️⃣',
                8: '8️⃣',
                9: '9️⃣'
            }[v]
        })

        if (isSurrender) {
            room.game._currentTurn = m.sender === room.game.playerX
            isWin = true
        }

        // حساب الجوائز العشوائية
        let dia = Math.floor(Math.random() * 2) // جوائز التعادل
        let tok = Math.floor(Math.random() * 2)
        let expp = Math.floor(Math.random() * 10)

        let dia2 = Math.floor(Math.random() * 15) // جوائز الفوز
        let tok2 = Math.floor(Math.random() * 10)
        let expp2 = Math.floor(Math.random() * 2500)

        let winner = isSurrender ? room.game.currentTurn : room.game.winner
        
        let str = `
🥊 *GOKU BLACK - TIC TAC TOE* 🥊
━━━━━━━━━━━━━━━━━━━━━━
❎ = @${room.game.playerX.split('@')[0]}
⭕ = @${room.game.playerO.split('@')[0]}
━━━━━━━━━━━━━━━━━━━━━━
     ${arr.slice(0, 3).join('')}
     ${arr.slice(3, 6).join('')}
     ${arr.slice(6).join('')}
━━━━━━━━━━━━━━━━━━━━━━
${isWin ? `🏆 *الفائز:* @${(isSurrender ? room.game.currentTurn : room.game.winner).split('@')[0]}\n\n✨ *لقد حصلت على مكافآت الفوز:*\n💎 *${dia2} ألماس*\n🪙 *${tok2} عملات*\n⚡ *${expp2} خبرة*` : isTie ? `🤝 *تعادل!!*\n\n✨ *لقد حصلتما على:*\n💎 *${dia} ألماس*\n⚡ *${expp} خبرة*` : `⏳ *دور اللاعب:* @${room.game.currentTurn.split('@')[0]}`}
━━━━━━━━━━━━━━━━━━━━━━
🚀 *بواسطة GOKU BLACK BOT MD*`.trim()

        let users = global.db.data.users
        
        // إرسال النتيجة للطرفين
        await this.sendMessage(m.chat, { text: str, mentions: this.parseMention(str) }, { quoted: m })

        if (isTie || isWin) {
            // إضافة جوائز التعادل
            users[room.game.playerX].limit += dia
            users[room.game.playerX].joincount += tok
            users[room.game.playerX].exp += expp

            users[room.game.playerO].limit += dia
            users[room.game.playerO].joincount += tok
            users[room.game.playerO].exp += expp

            // إضافة جوائز الفوز للمنتصر
            if (isWin) {
                users[winner].limit += dia2
                users[winner].joincount += tok2
                users[winner].exp += expp2
            }

            delete this.game[room.id] // إغلاق الغرفة
        }
    }
    return !0
}

export default handler
