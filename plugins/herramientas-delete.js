let handler = async (m, {conn, args, usedPrefix, command}) => {
// التحقق من أن المستخدم قام بالرد على رسالة أو منشن شخص
if (!m.quoted && !m.mentionedJid?.length && !args[0]) {
    return m.reply(`*⚠️ تنبيه:* يجب عليك الرد على الرسالة التي تريد حذفها، أو منشن الشخص لحذف رسائله الأخيرة.\n\n*مثال:* قم بالرد على رسالة واكتب \`${usedPrefix + command}\``)
}

try {
    // الحالة الأولى: حذف رسالة محددة بالرد عليها
    if (m.quoted) {
        let delet = m.quoted.sender
        let bang = m.quoted.id
        return conn.sendMessage(m.chat, { delete: { remoteJid: m.chat, fromMe: false, id: bang, participant: delet } })
    }

    // الحالة الثانية: حذف كمية من رسائل شخص محدد
    let target = ''
    if (m.mentionedJid?.length) {
        target = m.mentionedJid[0]
    } else if (args[0] && args[0].startsWith('+')) {
        target = args[0].replace(/[^0-9]/g, '') + '@s.whatsapp.net'
    } else {
        return m.reply('*⚠️ خطأ:* يجب عليك منشن الشخص أو الرد على رسالته أو وضع رقم هاتف صالح.')
    }

    // جلب الرسائل من سجل الدردشة (يعتمد على ذاكرة البوت)
    let chats = (await conn.chats[m.chat]?.messages) || []
    let messagesToDelete = Object.values(chats).filter((msg) => msg.key.participant === target || msg.key.remoteJid === target)

    if (!messagesToDelete.length) return m.reply('*📍 لم يتم العثور على رسائل حديثة لهذا المستخدم لحذفها.*')
    
    let totalToDelete = Math.min(messagesToDelete.length, 200) // الحد الأقصى 200 رسالة
    let deletedCount = 0

    for (let i = 0; i < totalToDelete; i++) {
        let message = messagesToDelete[i]
        try {
            await conn.sendMessage(m.chat, { delete: message.key })
            deletedCount++
            await new Promise(resolve => setTimeout(resolve, 100)) // تأخير بسيط لتجنب الحظر
        } catch (err) {
            console.log('❌ فشل حذف رسالة:', err)
        }
    }
    
    m.reply(`✅ تم بنجاح حذف ${deletedCount} رسالة من رسائل العضو المستهدف.`)

} catch (err) {
    console.error(err)
    m.reply('❌ حدث خطأ أثناء محاولة الحذف.')
}
}

handler.help = ['delete']
handler.tags = ['group']
// إضافة "حذف" و "امسح" كأوامر عربية
handler.command = /^del(ete)?|حذف|امسح$/i
handler.group = true
handler.admin = true
handler.botAdmin = true
handler.register = true

export default handler
