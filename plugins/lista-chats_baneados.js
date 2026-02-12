let handler = async (m, {conn}) => {
    // جلب قائمة المجموعات المحظورة من قاعدة البيانات
    let chats = Object.entries(global.db.data.chats).filter((chat) => chat[1].isBanned)

    // إذا لم يكن هناك أي مجموعات محظورة
    if (chats.length === 0) return m.reply('🌑 *لا توجد مجموعات محظورة حالياً. البوت يعمل في كل مكان يا زعيم!* 🥊')

    let caption = `*╭•·––| 🌑 المجموعات المحظورة |––·•*\n`
    caption += `│ *الإجمالي : ${chats.length} مجموعات*\n`
    
    caption += chats.map(([jid], i) => {
        let name = conn.getName(jid) || 'مجموعة غير معروفة'
        return `│\n│ *${i + 1}.* ${name}\n│ 🆔 ${jid}\n│ - - - - - - - - -`
    }).join('\n')

    caption += `\n*╰•·–––––––––––––––––––·•*`

    await conn.reply(m.chat, caption, m, {
        mentions: await conn.parseMention(caption)
    })
}

handler.help = ['listabanchats']
handler.tags = ['owner']
// أوامر التشغيل بالعربية: مجموعات_محظورة، قائمة_البان، banchats
handler.command = /^(chat(s)?baneado(s)?|list(a)?chat(s)?|list(a)?ban(chat(s)?)?|مجموعات_محظورة|قائمة_البان)$/i
handler.owner = true // متاح لك فقط يا ديمونيو

export default handler
