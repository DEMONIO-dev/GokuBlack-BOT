import fetch from 'node-fetch'

let handler = async (m, { usedPrefix, conn }) => {
    let who
    if (m.isGroup) who = m.mentionedJid[0] ? m.mentionedJid[0] : m.sender
    else who = m.sender
    
    let name = conn.getName(who)
    let user = global.db.data.users[who]
    let premium = user.premium

    // تعريف الموارد الأساسية للمحفظة
    const cartera = {
        economia: {
            exp: true,
            limit: true,
            money: true
        }
    }

    // جلب الرموز والقيم من قاعدة البيانات
    const recursos = Object.keys(cartera.economia)
        .map((v) => user[v] !== undefined && `*${global.rpgshop.emoticon(v)} ⇢ ${user[v].toLocaleString()}*`)
        .filter((v) => v)
        .join('\n')
        .trim()

    let cart = `🎟️ *عضوية بريميوم:* ${premium ? '✅' : '❌'}\n`
    cart += `━━━━━━━━━━━━━━━━━━━━\n`
    cart += `👝 *المستخدم:* @${who.split('@')[0]}\n\n`
    cart += `${recursos}\n`
    cart += `━━━━━━━━━━━━━━━━━━━━\n`
    cart += `*💡 لمشاهدة بقية الموارد، استخدم أمر:* \n*${usedPrefix}inventory*`

    // إرسال الرسالة بواجهة احترافية
    await conn.sendMessage(m.chat, {
        text: cart,
        contextInfo: {
            mentionedJid: [who],
            externalAdReply: {
                title: '👝 محفظة الموارد - GOKU BLACK',
                body: `الحالة: ${premium ? 'عضو مميز' : 'عضو عادي'}`,
                thumbnailUrl: 'https://telegra.ph/file/bb6768e019760933dadc7.jpg',
                sourceUrl: 'https://whatsapp.com/channel/0029VajVvLh65yD79998vA1S',
                mediaType: 1,
                renderLargerThumbnail: false
            }
        }
    }, { quoted: m })
}

handler.help = ['bal2']
handler.tags = ['xp']
handler.command = ['bal2', 'cartera', 'wallet', 'محفظة', 'رصيد2']

export default handler
