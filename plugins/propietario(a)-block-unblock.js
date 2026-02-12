let handler = async (m, { text, conn, usedPrefix, command }) => {
    // تحديد المستخدم المستهدف (منشن، رد، أو رقم)
    let who = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text ? text.replace(/[^0-9]/g, '') + '@s.whatsapp.net' : false
    
    let why = `*⚠️ يرجى منشن المستخدم أو الرد على رسالته.*\n\n*مثال:*\n${usedPrefix + command} @tag`
    
    if (!who) return conn.reply(m.chat, why, m, { mentions: [m.sender] })

    let res = []
    // تنظيف الأمر للتعامل مع الحالات المختلفة
    let action = /^(block|bloquear)$/i.test(command) ? 'block' : 'unblock'

    try {
        if (action === 'block') {
            // منع البوت من حظر المطور (أنت)
            if (global.owner.some(owner => who.includes(owner[0]))) {
                return m.reply(`*❌ لا يمكنني حظر المطور (Owner) من الواتساب!*`)
            }
            
            await conn.updateBlockStatus(who, 'block')
            res.push(who)
        } else {
            await conn.updateBlockStatus(who, 'unblock')
            res.push(who)
        }
    } catch (e) {
        console.error(e)
        return m.reply(`*❌ حدث خطأ أثناء تنفيذ العملية.*`)
    }

    // إرسال رسالة النجاح
    if (res[0]) {
        let status = action === 'block' ? 'حظر' : 'إلغاء حظر'
        conn.reply(m.chat, `*✅ تم ${status} المستخدم @${who.split('@')[0]} من الواتساب بنجاح.*`, m, { mentions: res })
    }
}

handler.help = ['block', 'unblock']
handler.tags = ['owner']
handler.command = /^(block|unblock|bloquear|desbloquear)$/i
handler.owner = true // أنت فقط (DEMONIO) من يتحكم بجهات اتصال البوت

export default handler
