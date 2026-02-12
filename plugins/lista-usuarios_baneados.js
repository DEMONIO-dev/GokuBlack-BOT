let handler = async (m, {conn, isOwner}) => {
    // جلب قائمة المستخدمين المحظورين من قاعدة البيانات
    let users = Object.entries(global.db.data.users).filter((user) => user[1].banned)

    // إذا لم يكن هناك أي مستخدم محظور
    if (users.length === 0) return m.reply('🌑 *لا يوجد أي مستخدم محظور حالياً. الجميع يرتعد خوفاً من قوة غوكو بلاك!* 🥊')

    let caption = `*╭•·–| 🌑 المستخدمين المحظورين |–·•*\n`
    caption += `│ *الإجمالي : ${users.length} مستخدمين*\n`
    
    caption += users.map(([jid], i) => {
        let name = conn.getName(jid) || 'مستخدم مجهول'
        // المنشن للمطور فقط، وللبقية يظهر الرقم حماية للخصوصية
        let mention = isOwner ? `@${jid.split`@`[0]}` : `+${jid.split`@`[0]}`
        
        return `│\n│ *${i + 1}.* ${name}\n│ 👤 ${mention}\n│ - - - - - - - - -`
    }).join('\n')

    caption += `\n│ *هؤلاء الأشخاص محرومون من استخدام 𝐆𝐎𝐊𝐔 𝐁𝐋𝐀𝐂𝐊*\n`
    caption += `*╰•·–––––––––––––––––––·•*`.trim()

    await conn.reply(m.chat, caption, m, {
        mentions: await conn.parseMention(caption)
    })
}

handler.help = ['listbanuser']
handler.tags = ['owner']
// أوامر التشغيل بالعربية: المحظورين_عام، قائمة_الطرد، بان_يوزر
handler.command = /^(listbanuser|listausuarios|listbanuser|listabaneados|listban|المحظورين_عام|قائمة_الطرد)$/i

export default handler
