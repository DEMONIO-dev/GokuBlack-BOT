let pajak = 0
let handler = async (m, {conn, text, usedPrefix, command}) => {
    let who
    // دعم المنشن أو الرد على الرسالة
    if (m.isGroup) who = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : false
    else who = m.chat
    
    if (!who) throw `*⚠️ يرجى منشن المستخدم أو الرد على رسالته لإضافة الـ Tokens*`
    
    // استخراج العدد من النص
    let txt = text.replace('@' + who.split`@`[0], '').trim()
    if (!txt) throw `*🪙 يرجى إدخال كمية التوكنز المراد إضافتها*`
    if (isNaN(txt)) throw `*🔢 يرجى إدخال أرقام فقط*`
    
    try {
        let tok = parseInt(txt)
        let joincount = tok
        let pjk = Math.ceil(tok * pajak)
        joincount += pjk
        
        if (joincount < 1) throw `*❌ الحد الأدنى للإضافة هو 1 توكن*`
        
        let users = global.db.data.users
        // حماية لضمان عدم تعطل البوت إذا كان المستخدم جديداً
        if (!users[who]) users[who] = { exp: 0, limit: 10, lastclaim: 0, registered: false, joincount: 0 }
        
        users[who].joincount += tok
        
        let response = `╭━━━[ 𝙏𝙊𝙆𝙀𝙉(𝙎) 🪙 ]━━━⬣\n┃\n┃ღ *PARA | FOR:* @${who.split`@`[0]}\n┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈\n┃ღ *AÑADIDO | ADDED:* ${tok} Token(s) 🪙\n┃ღ *TOTAL:* ${users[who].joincount}\n┃\n╰━━━━━━━━━━━━━━⬣`
        
        conn.reply(m.chat, response, m, {
            contextInfo: { mentionedJid: [who] }
        })
        
    } catch (e) {
        console.error(e)
        m.reply(`*❗ حدث خطأ أثناء تنفيذ الأمر*`)
    }
}

handler.help = ['addtokens <@user>']
handler.tags = ['xp']
handler.command = ['añadirtokens', 'dartokens', 'dartoken', 'اضف_توكن']
handler.group = true
handler.owner = true // أنت فقط (DEMONIO) من يملك هذه الصلاحية

export default handler
