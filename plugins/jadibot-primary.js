import ws from 'ws'

let handler = async (m, {conn, usedPrefix, args}) => {
    // التحقق من الإشارة أو الرد
    if (!args[0] && !m.quoted)
        return m.reply(`⚠️ *منشن البوت أو قم بالرد على رسالته.*\n> مثال: *${usedPrefix}setprimary @0*`)

    let numBot = conn.user.lid ? conn.user.lid.replace(/:.*/, '') : conn.user.jid.replace(/[^0-9]/g, '')
    let numBot2 = global.conn.user.lid ? global.conn.user.lid.replace(/:.*/, '') : global.conn.user.jid.replace(/[^0-9]/g, '')
    
    const detectwhat = m.sender.includes('@lid') ? `${numBot2}@lid` : global.conn.user.jid
    const detectwhat2 = m.sender.includes('@lid') ? `${numBot}@lid` : conn.user.jid
    const pref = m.sender.includes('@lid') ? '@lid' : '@s.whatsapp.net'
    
    const users = [
        ...new Set([...global.conns.filter((conn) => conn.user && conn.ws.socket && conn.ws.socket.readyState !== ws.CLOSED).map((conn) => conn)])
    ]

    let botJid
    let selectedBot

    if (m.mentionedJid && m.mentionedJid.length > 0) {
        botJid = m.mentionedJid[0]
    } else if (m.quoted) {
        botJid = m.quoted.sender
    } else {
        botJid = args[0].replace(/[^0-9]/g, '') + pref
    }

    // البحث عن البوت في قائمة البوتات النشطة
    if (botJid === detectwhat2 || botJid === detectwhat) {
        selectedBot = conn
    } else {
        selectedBot = users.find((v) => v.user.jid === botJid)
    }

    if (!selectedBot) {
        return conn.reply(m.chat, '⚠️ *هذا البوت ليس جزءاً من نظام GOKU BLACK، تأكد من البوتات النشطة باستخدام أمر .bots*', m)
    }

    let chat = global.db.data.chats[m.chat]
    if (chat.primaryBot === botJid) {
        return conn.reply(m.chat, '🌑 *هذا البوت هو بالفعل البوت الأساسي المعتمد في هذه المجموعة.*', m)
    }

    // تعيين البوت كبوت أساسي
    chat.primaryBot = botJid
    conn.sendMessage(m.chat, { text: '✅ *تم تعيين هذا البوت كبوت أساسي للمجموعة.*\n\n> لن تقوم البوتات الأخرى التابعة للنظام بالرد هنا لتجنب الإزعاج. 🥊' }, { quoted: m })
}

handler.help = ['setprimary <@tag>']
handler.tags = ['jadibot']
// أوامر التشغيل: الأساسي، setprimary
handler.command = ['setprimary', 'الأساسي', 'الاساسي']
handler.group = true // يعمل في المجموعات فقط
handler.admin = true // للمشرفين فقط

export default handler
