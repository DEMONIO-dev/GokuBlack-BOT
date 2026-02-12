let pajak = 0
let handler = async (m, {conn, text, usedPrefix, command}) => {
    let who
    // دعم المنشن أو الرد أو الرقم في الخاص
    if (m.isGroup) who = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : false
    else who = m.chat
    
    if (!who) throw `*⚠️ يرجى منشن المستخدم أو الرد على رسالته لسحب العملات منه*`
    
    // تنظيف النص لاستخراج المبلغ فقط
    let txt = text.replace('@' + who.split`@`[0], '').trim()
    if (!txt) throw `*💰 يرجى إدخال كمية العملات المراد سحبها*`
    if (isNaN(txt)) throw `*🔢 يرجى إدخال أرقام فقط (بدون رموز)*`
    
    try {
        let coins = parseInt(txt)
        let money = coins
        let pjk = Math.ceil(coins * pajak)
        money -= pjk
        
        if (money < 1) throw `*❌ الحد الأدنى للسحب هو 1 عملة*`
        
        let users = global.db.data.users
        // التأكد من وجود حساب للمستخدم في قاعدة البيانات
        if (!users[who]) users[who] = { exp: 0, limit: 10, lastclaim: 0, registered: false, money: 0 }
        
        // تنفيذ عملية الخصم من متغير money في قاعدة البيانات
        users[who].money -= coins
        
        let response = `╭━━━[ 𝘾𝙊𝙄𝙉𝙎 | GOKU BLACK 🪙 ]━━━⬣\n┃\n┃ღ *PARA | FOR:* @${who.split`@`[0]}\n┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈\n┃ღ *SE ELIMINÓ | REMOVED:* ${coins} Coins 🪙\n┃ღ *TOTAL:* ${users[who].money}\n┃\n╰━━━━━━━━━━━━━━⬣`
        
        conn.reply(m.chat, response, m, {
            contextInfo: { mentionedJid: [who] }
        })
        
    } catch (e) {
        console.error(e)
        m.reply(`*❗ حدث خطأ أثناء تنفيذ عملية السحب*`)
    }
}

handler.help = ['removecoins <@user>']
handler.tags = ['rpg']
// تعريب الأوامر لتناسب GOKU BLACK BOT MD
handler.command = [
    'eliminargatacoins',
    'eliminargata',
    'eliminarcoins',
    'quitargatacoins',
    'quitargata',
    'quitarcoins',
    'delgatacoins',
    'delgata',
    'delcoins',
    'سحب_عملات',
    'خصم_عملات'
]
handler.group = true
handler.owner = true // أنت فقط (DEMONIO) من يملك هذه الصلاحية

export default handler
