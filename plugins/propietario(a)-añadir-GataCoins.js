let pajak = 0
let handler = async (m, {conn, text, usedPrefix, command}) => {
    let who
    // دعم المنشن، الرد على الرسالة، أو الخاص
    if (m.isGroup) who = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : false
    else who = m.chat
    
    if (!who) throw `*⚠️ يرجى منشن المستخدم أو الرد على رسالته لإضافة العملات*`
    
    // استخراج المبلغ من النص
    let txt = text.replace('@' + who.split`@`[0], '').trim()
    if (!txt) throw `*💰 يرجى إدخال كمية العملات المراد إضافتها*`
    if (isNaN(txt)) throw `*🔢 يرجى إدخال أرقام فقط*`
    
    try {
        let coins = parseInt(txt)
        let money = coins
        let pjk = Math.ceil(coins * pajak)
        money += pjk
        
        if (money < 1) throw `*❌ الحد الأدنى للإضافة هو 1 عملة*`
        
        let users = global.db.data.users
        // التأكد من وجود حساب للمستخدم في قاعدة البيانات
        if (!users[who]) users[who] = { exp: 0, limit: 10, lastclaim: 0, registered: false, money: 0 }
        
        users[who].money += coins
        
        let response = `╭━━━[ 𝘾𝙊𝙄𝙉𝙎 | 𝙂𝙊𝙆𝙐 𝘽𝙇𝘼𝘾𝙆 🪙 ]━━━⬣\n┃\n┃ღ *PARA | FOR:* @${who.split`@`[0]}\n┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈\n┃ღ *AÑADIDO | ADDED:* ${coins} Coins 🪙\n┃ღ *TOTAL:* ${users[who].money}\n┃\n╰━━━━━━━━━━━━━━⬣`
        
        conn.reply(m.chat, response, m, {
            contextInfo: { mentionedJid: [who] }
        })
        
    } catch (e) {
        console.error(e)
        m.reply(`*❗ حدث خطأ أثناء تنفيذ الأمر*`)
    }
}

handler.help = ['addcoins <@user>']
handler.tags = ['rpg']
handler.command = ['añadirgatacoins', 'añadirgata', 'añadircoins', 'dargatacoins', 'dargata', 'darcoins', 'اضف_عملات']
handler.group = true
handler.rowner = true // أنت فقط (DEMONIO) من يملك هذه الصلاحية

export default handler
