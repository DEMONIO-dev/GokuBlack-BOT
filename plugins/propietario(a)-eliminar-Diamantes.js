let pajak = 0
let handler = async (m, {conn, text, usedPrefix, command}) => {
    let who
    // دعم المنشن أو الرد أو في الخاص
    if (m.isGroup) who = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : false
    else who = m.chat
    
    if (!who) throw `*⚠️ يرجى منشن المستخدم أو الرد على رسالته لسحب الألماس منه*`
    
    // استخراج الرقم من النص
    let txt = text.replace('@' + who.split`@`[0], '').trim()
    if (!txt) throw `*💎 يرجى إدخال كمية الألماس المراد سحبها*`
    if (isNaN(txt)) throw `*🔢 يرجى إدخال أرقام فقط*`
    
    let dmt = parseInt(txt)
    let limit = dmt
    let pjk = Math.ceil(dmt * pajak)
    limit -= pjk
    
    if (limit < 1) throw `*❌ الحد الأدنى للسحب هو 1 ماسة*`
    
    let users = global.db.data.users
    // حماية لضمان وجود المستخدم في قاعدة البيانات
    if (!users[who]) users[who] = { exp: 0, limit: 10, lastclaim: 0, registered: false }
    
    // تنفيذ عملية الخصم
    users[who].limit -= dmt
    
    let response = `╭━[ 𝘿𝙄𝘼𝙈𝘼𝙉𝙏𝙀𝙎 | 𝘿𝙄𝘼𝙈𝙊𝙉𝘿 💎 ]━⬣\n┃\n┃ღ *PARA | FOR:* @${who.split`@`[0]}\n┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈\n┃ღ *SE ELIMINÓ | REMOVED:* ${dmt} 💎\n┃ღ *TOTAL:* ${users[who].limit}\n┃\n╰━━━━━━━━━━━━━━⬣`
    
    conn.reply(m.chat, response, m, {
        contextInfo: { mentionedJid: [who] }
    })
}

handler.help = ['removerdi <@user>']
handler.tags = ['xp']
// تعريب الأوامر
handler.command = ['eliminardiamantes', 'quitardiamantes', 'quitardiamante', 'deldiamante', 'deldiamantes', 'سحب_الماس', 'خصم_الماس']
handler.group = true
handler.owner = true // خاص بـ DEMONIO فقط

export default handler
