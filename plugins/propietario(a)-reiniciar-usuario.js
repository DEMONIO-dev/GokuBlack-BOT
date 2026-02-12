let handler = async (m, {conn, text, usedPrefix, command}) => {
    let who
    // تحديد المستخدم سواء بالمنشن أو الرد أو كتابة الرقم
    if (m.isGroup) who = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text ? (text.replace(/[^0-9]/g, '') + '@s.whatsapp.net') : false
    else who = m.chat

    if (!who) return conn.reply(m.chat, `*⚠️ يرجى منشن المستخدم، أو الرد على رسالته، أو كتابة رقمه لإعادة ضبط بياناته.*\n\n*مثال:*\n${usedPrefix + command} @tag`, m)

    // التحقق من وجود المستخدم في قاعدة البيانات
    if (!global.db.data.users[who]) return conn.reply(m.chat, `*🥺 هذا المستخدم غير موجود في قاعدة بيانات GOKU BLACK BOT MD.*`, m)

    let number = who.split('@')[0]

    try {
        // حذف بيانات المستخدم بالكامل
        delete global.db.data.users[who]
        
        let response = `*✅ تمت إعادة الضبط بنجاح!*
        
*👤 المستخدم:* @${number}
*🗑️ الحالة:* تم حذف كافة بياناته من قاعدة البيانات.
*📢 إشعار:* سيبدأ المستخدم الآن من الصفر (المستوى 0، الألماس الافتراضي، إلخ).`

        await conn.reply(m.chat, response, m, { mentions: [who] })

    } catch (e) {
        console.error(e)
        m.reply(`*❌ حدث خطأ أثناء محاولة حذف بيانات المستخدم.*`)
    }
}

handler.help = ['restablecerdatos']
handler.tags = ['owner']
// تعريب الأوامر لتناسب GOKU BLACK BOT MD
handler.command = /^(restablecerdatos|borrardatos|تصفير_بيانات|حذف_بيانات|deletedatauser)$/i
handler.owner = true // خاص بـ DEMONIO فقط

export default handler
