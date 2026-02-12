let handler = async (m, { conn, args, usedPrefix, command }) => {
    let who
    if (m.isGroup) who = args[0] ? args[0] : m.chat
    else who = args[0]

    if (!global.db.data.chats[who]) return await conn.reply(m.chat, `*❌ هذه المجموعة غير مسجلة في قاعدة البيانات.*`, m)

    // إلغاء وقت انتهاء الصلاحية
    global.db.data.chats[who].expired = false

    let caption = `*✅ تم بنجاح إزالة وقت انتهاء الصلاحية لهذا الجروب.*\n\n*GOKU BLACK BOT MD* سيبقى الآن في المجموعة بشكل دائم ما لم يتم طرده أو تفعيل وقت جديد.`
    
    await conn.reply(m.chat, caption, m, {
        contextInfo: {
            externalAdReply: {
                title: '⚙️ إعدادات المطور - غوكو بلاك',
                body: 'تم إلغاء المؤقت الزمني بنجاح',
                thumbnailUrl: 'https://telegra.ph/file/bb6768e019760933dadc7.jpg',
                sourceUrl: 'https://whatsapp.com/channel/0029VajVvLh65yD79998vA1S',
                mediaType: 1
            }
        }
    })
}

handler.help = ['delexpired']
handler.tags = ['owner']
handler.command = /^(delbot|delbottemporal|delbotemporal|إلغاء_المؤقت|مسح_الوقت)$/i
handler.owner = true

export default handler
