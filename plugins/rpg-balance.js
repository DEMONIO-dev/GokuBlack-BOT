let handler = async (m, { conn, usedPrefix }) => {
    let who
    if (m.isGroup) who = m.mentionedJid[0] ? m.mentionedJid[0] : m.sender
    else who = m.sender
    
    let name = conn.getName(who)
    let user = global.db.data.users[who]

    let d = `╭━━〔 🔖 *المحفظة والبنك* 〕━━⬣
┃ *المستخدم:* ┃ @${who.split('@')[0]}
┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃ *💎 الألماس:* ${user.limit} (في جيبك)
┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃ *🏦 البنك:* ${user.banco} (في خزنتك)
╰━━━━〔 *GOKU BLACK BOT* 〕━━━⬣

*🛒 شراء الألماس (باستخدام XP):*
• ${usedPrefix}buy *الكمية*
• ${usedPrefix}buyall

*🛒 شراء الألماس (باستخدام العملات):*
• ${usedPrefix}buy2 *الكمية*
• ${usedPrefix}buyall2

*🏦 إدارة أموالك في البنك:*
• ${usedPrefix}dep *إيداع مبلغ*
• ${usedPrefix}retirar *سحب مبلغ*`

    // التحقق من نوع الواتساب لإرسال الرسالة بشكل صحيح
    await conn.reply(m.chat, d, m, {
        contextInfo: {
            mentionedJid: [who],
            externalAdReply: {
                title: '🏦 نظام البنك المركزي - غوكو بلاك',
                body: `رصيدك الحالي: ${user.limit + user.banco} ألماس`,
                thumbnailUrl: 'https://telegra.ph/file/bb6768e019760933dadc7.jpg',
                sourceUrl: 'https://whatsapp.com/channel/0029VajVvLh65yD79998vA1S',
                mediaType: 1,
                renderLargerThumbnail: false
            }
        }
    })
}

handler.help = ['bal']
handler.tags = ['xp']
handler.command = ['bal', 'diamantes', 'diamond', 'balance', 'رصيدي', 'الماس']

export default handler
