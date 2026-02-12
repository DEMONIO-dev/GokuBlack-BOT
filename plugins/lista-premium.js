let handler = async (m, {conn, isOwner}) => {
    // جلب قائمة المستخدمين الذين يمتلكون ميزة البريميوم
    let vip = global.db.data.users[m.sender].premium
    let prem = Object.entries(global.db.data.users).filter((user) => user[1].premium)

    // نص الرسالة بتنسيق فخم
    let caption = `🎟️ *نخبة مستخدمي 𝐆𝐎𝐊𝐔 𝐁𝐋𝐀𝐂𝐊 (VIP)* 🎟️\n`
    caption += `*╭•·–––––––––––––––––––·•*\n`
    caption += `│ *الإجمالي : ${prem.length} أعضاء مميزين*\n`
    
    caption += prem.map(([jid], i) => {
        let name = conn.getName(jid) || 'عضو مجهول'
        // المنشن للمطور فقط، وللبقية يظهر الرقم حماية للخصوصية
        let mention = isOwner ? `@${jid.split`@`[0]}` : `+${jid.split`@`[0]}`
        return `│\n│ *${i + 1}.* ${name}\n│ 👤 ${mention}\n│ - - - - - - - - -`
    }).join('\n')

    caption += `\n*╰•·–––––––––––––––––––·•*\n\n`
    
    // حالة المستخدم الذي طلب الأمر
    caption += `🎟️ *حالة اشتراكك :* ${vip ? '✅ *مميز (VIP)*' : '❌ *عادي*'}\n`
    caption += `\n${wm}`

    await conn.reply(m.chat, caption, m, {
        mentions: await conn.parseMention(caption)
    })
}

handler.help = ['listapremium']
handler.tags = ['main', 'premium']
// أوامر التشغيل بالعربية: المميزين، فيب، بريميوم
handler.command = /^(listapremium|listpremium|المميزين|فيب|بريميوم)$/i

export default handler
