let handler = async (m, {conn, isOwner}) => {
    // جلب قائمة المستخدمين الذين لديهم شريك في قاعدة البيانات
    let relacion = Object.entries(global.db.data.users).filter((user) => user[1].pasangan)
    let user = conn.getName(m.sender)
    let pareja = global.db.data.users[m.sender].pasangan

    // نص الرسالة
    let caption = `💞 *قائمة العلاقات في نظام 𝐆𝐎𝐊𝐔 𝐁𝐋𝐀𝐂𝐊* 💞\n`
    caption += `*╭•·–––––––––––––––––––·•*\n`
    caption += `│ *الإجمالي : ${relacion.length} مستخدمين مرتبطين*\n`
    
    caption += relacion.map(([jid], i) => {
        let name = conn.getName(jid) || 'مستخدم مجهول'
        let mention = isOwner ? `@${jid.split`@`[0]}` : `+${jid.split`@`[0]}`
        return `│\n│ *${i + 1}.* ${name}\n│ 👤 ${mention}\n│ - - - - - - - - -`
    }).join('\n')

    caption += `\n*╰•·–––––––––––––––––––·•*\n\n`
    
    // قسم شريك المستخدم الذي أرسل الأمر
    caption += `💟 *شريكي :* ${pareja ? `*${user} 💞 ${conn.getName(pareja)}*` : '❌ *أنت لا تملك شريكاً حالياً*'}\n`
    caption += `\n${wm}`

    await conn.reply(m.chat, caption, m, {
        mentions: await conn.parseMention(caption)
    })
}

handler.help = ['listaparejas']
handler.tags = ['main', 'fun']
// أوامر التشغيل بالعربية: قائمة_المرتبطين، المتزوجين، المرتبطين
handler.command = /^(listaparejas|listarelacion|listship|listpareja|المرتبطين|المتزوجين|قائمة_المرتبطين)$/i

export default handler
