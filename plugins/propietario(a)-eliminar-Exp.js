let pajak = 0
let handler = async (m, {conn, text, usedPrefix, command}) => {
    let who
    // دعم المنشن أو الرد أو الخاص
    if (m.isGroup) who = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : false
    else who = m.chat
    
    if (!who) throw `*⚠️ يرجى منشن المستخدم أو الرد على رسالته لسحب الـ EXP منه*`
    
    // استخراج القيمة من النص
    let txt = text.replace('@' + who.split`@`[0], '').trim()
    if (!txt) throw `*⚡ يرجى إدخال كمية الخبرة (EXP) المراد سحبها*`
    if (isNaN(txt)) throw `*🔢 يرجى إدخال أرقام فقط*`
    
    try {
        let xp = parseInt(txt)
        let exp = xp
        let pjk = Math.ceil(xp * pajak)
        exp -= pjk
        
        if (exp < 1) throw `*❌ الحد الأدنى للسحب هو 1 EXP*`
        
        let users = global.db.data.users
        // حماية لضمان وجود المستخدم في قاعدة البيانات
        if (!users[who]) users[who] = { exp: 0, limit: 10, lastclaim: 0, registered: false, level: 0 }
        
        // تنفيذ عملية الخصم
        users[who].exp -= xp
        
        let response = `╭━[ 𝙀𝙓𝙋𝙀𝙍𝙄𝙀𝙉𝘾𝙄𝘼 | 𝙀𝙓𝙋 ⚡]━⬣\n┃\n┃ღ *PARA | FOR:* @${who.split`@`[0]}\n┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈\n┃ღ *SE ELIMINÓ | REMOVED:* ${xp} EXP ⚡\n┃ღ *TOTAL:* ${users[who].exp}\n┃\n╰━━━━━━━━━━━━━━⬣`
        
        conn.reply(m.chat, response, m, {
            contextInfo: { mentionedJid: [who] }
        })
        
    } catch (e) {
        console.error(e)
        m.reply(`*❗ حدث خطأ أثناء تنفيذ الأمر*`)
    }
}

handler.help = ['removexp <@user>']
handler.tags = ['xp']
// تعريب الأوامر
handler.command = [
    'eliminarxp',
    'eliminarexp',
    'eliminarexperiencia',
    'quitarexperiencia',
    'quitarxp',
    'quitarexp',
    'delexperiencia',
    'delxp',
    'ازالة_اكسبي',
    'خصم_اكسبي'
]
handler.group = true
handler.owner = true // خاص بـ DEMONIO فقط

export default handler
