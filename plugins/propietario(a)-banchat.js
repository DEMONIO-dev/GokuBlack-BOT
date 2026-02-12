let handler = async (m, { conn, command }) => {
    let chat = global.db.data.chats[m.chat]
    
    if (command === 'banchat' || command === 'bangata') {
        if (chat.isBanned) return m.reply('*⚠️ هذه المجموعة محظورة بالفعل من استخدام البوت.*')
        chat.isBanned = true
        await m.reply(`*🚫 تم حظر هذه المجموعة بنجاح!* \n*لن يستجيب GOKU BLACK BOT MD لأي أوامر هنا حتى يتم فك الحظر من قبل المطور (DEMONIO).*`)
    }

    if (command === 'unbanchat') {
        if (!chat.isBanned) return m.reply('*⚠️ هذه المجموعة ليست محظورة.*')
        chat.isBanned = false
        await m.reply(`*🥳 تم فك الحظر عن المجموعة بنجاح!* \n*أنا متاح الآن لخدمتكم مرة أخرى.*`)
    }
}

handler.help = ['banchat', 'unbanchat']
handler.tags = ['owner']
handler.command = /^(banchat|unbanchat|bangata)$/i
handler.owner = true // أنت فقط من تملك صلاحية التحكم في تواجد البوت

export default handler
