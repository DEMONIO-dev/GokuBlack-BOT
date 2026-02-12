let handler = async (m, {conn, isOwner}) => {
    // جلب قائمة المستخدمين الذين لديهم تحذيرات في قاعدة البيانات
    let adv = Object.entries(global.db.data.users).filter((user) => user[1].warn > 0)
    let user = global.db.data.users

    // إذا لم يكن هناك أي مستخدم محذر
    if (adv.length === 0) return m.reply('🌑 *لا يوجد أي مستخدم محذر حالياً. الجميع يلتزم بقوانين غوكو بلاك!* 🥊')

    let caption = `🌑 *قائمة المستخدمين المحذرين* 🌑\n`
    caption += `*╭•·–––––––––––––––––––·•*\n`
    caption += `│ *الإجمالي : ${adv.length} مستخدمين*\n`
    
    caption += adv.map(([jid, user], i) => {
        let name = conn.getName(jid) || 'مستخدم مجهول'
        let warnCount = user.warn || 0
        // إظهار المنشن فقط للمطور أو إذا كان البوت يملك الصلاحية
        let mention = isOwner ? `@${jid.split`@`[0]}` : `+${jid.split`@`[0]}`
        
        return `│\n│ *${i + 1}.* ${name} *(${warnCount}/4)*\n│ 👤 ${mention}\n│ - - - - - - - - -`
    }).join('\n')

    caption += `\n*╰•·–––––––––––––––––––·•*\n\n`
    caption += `⚠️ *ملاحظة:* عند وصول المستخدم إلى *4/4* تحذيرات، سيتم اتخاذ إجراء تلقائي ضده.`

    await conn.reply(m.chat, caption, m, {
        mentions: await conn.parseMention(caption)
    })
}

handler.help = ['listadv']
handler.tags = ['group', 'owner']
// أوامر التشغيل بالعربية: قائمة_التحذيرات، المحذرين، listadv
handler.command = /^(listaadv|listadv|adv|advlist|advlista|المحذرين|قائمة_التحذيرات)$/i

export default handler
