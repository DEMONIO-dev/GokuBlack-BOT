let pajak = 0
let handler = async (m, {conn, text, usedPrefix, command}) => {
    let who
    if (m.isGroup) who = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : false
    else who = m.chat
    
    if (!who) throw `*⚠️ يرجى منشن المستخدم أو الرد على رسالته لإضافة الألماس*`
    
    let txt = text.replace('@' + who.split`@`[0], '').trim()
    if (!txt) throw `*💎 يرجى إدخال كمية الألماس المراد إضافتها*`
    if (isNaN(txt)) throw `*🔢 يرجى إدخال أرقام فقط، لا رموز*`
    
    try {
        let dmt = parseInt(txt)
        let limit = dmt
        let pjk = Math.ceil(dmt * pajak)
        limit += pjk
        
        if (limit < 1) throw `*❌ الحد الأدنى للإضافة هو 1 ماسة*`
        
        let users = global.db.data.users
        if (!users[who]) users[who] = { exp: 0, limit: 10, lastclaim: 0, registered: false } // حماية في حال عدم وجود المستخدم
        
        users[who].limit += dmt
        
        let response = `╭━[ 𝘿𝙄𝘼𝙈𝘼𝙉𝙏𝙀𝙎 | 𝘿𝙄𝘼𝙈𝙊𝙉𝘿 💎 ]━⬣\n┃\n┃ღ *PARA | FOR:* @${who.split`@`[0]}\n┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈\n┃ღ *AÑADIDO | ADDED:* ${dmt} 💎\n┃ღ *TOTAL:* ${users[who].limit}\n┃\n╰━━━━━━━━━━━━━━⬣`
        
        conn.reply(m.chat, response, m, {
            contextInfo: { mentionedJid: [who] }
        })
        
    } catch (e) {
        console.error(e)
        m.reply(`*❗ حدث خطأ أثناء تنفيذ الأمر*`)
    }
}

handler.help = ['adddi <@user>']
handler.tags = ['xp']
handler.command = ['añadirdiamantes', 'dardiamantes', 'dardiamante', 'اضف_الماس']
handler.group = true
handler.owner = true // لضمان أنك وحدك (DEMONIO) من يتحكم بالموارد

export default handler
