import fetch from 'node-fetch'

const handler = async (m, { conn, command, text, isAdmin }) => {
    // التحقق من أن المستخدم مشرف
    if (!isAdmin) return m.reply('⚠️ *تنبيه:* هذا الأمر مخصص للمشرفين فقط.')

    // تحديد الشخص المستهدف (عبر المنشن أو الرد)
    let user = m.mentionedJid[0] ? m.mentionedJid[0] : (m.quoted ? m.quoted.sender : text)
    if (!user) return m.reply(`⚠️ *تنبيه:* يرجى تحديد الشخص عن طريق المنشن أو الرد على رسالته.`)

    // منع كتم المالك أو البوت نفسه
    let owner = global.owner[0][0] + '@s.whatsapp.net'
    if (user === owner) return m.reply('❌ *خطأ:* لا يمكن كتم مطور البوت.')
    if (user === conn.user.jid) return m.reply('❌ *خطأ:* لا يمكنني كتم نفسي.')

    let users = global.db.data.users[user]
    if (!users) global.db.data.users[user] = { mauto: false } // تأكد من وجود بيانات المستخدم

    if (command === 'mute' || command === 'كتم') {
        if (users.muto) return m.reply('⚠️ *تنبيه:* هذا العضو مكتوم بالفعل.')
        
        users.muto = true
        await conn.reply(m.chat, `✅ *تم الكتم:*\nسيتم الآن حذف رسائل @${user.split('@')[0]} تلقائياً في هذه المجموعة.`, m, { mentions: [user] })

    } else if (command === 'unmute' || command === 'تكلم') {
        if (!users.muto) return m.reply('⚠️ *تنبيه:* هذا العضو غير مكتوم حالياً.')
        
        users.muto = false
        await conn.reply(m.chat, `✅ *تم إلغاء الكتم:*\nيمكن لـ @${user.split('@')[0]} التحدث الآن بحرية.`, m, { mentions: [user] })
    }
}

handler.command = /^(mute|unmute|كتم|تكلم)$/i
handler.group = true
handler.admin = true
handler.botAdmin = true

export default handler
