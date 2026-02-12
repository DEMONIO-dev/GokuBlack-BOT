let handler = async (m, {conn, command, usedPrefix}) => {
let resp
try {
    // التحقق مما إذا كان المستخدم فعلياً بوت فرعي نشط
    if (global.conns.some((c) => c.user.jid === conn.user.jid)) {
        
        if (/stop|detener|إيقاف|ايقاف/i.test(command)) {
            let i = global.conns.indexOf(conn)
            
            // التأكد أن البوت الأساسي لا يحاول إيقاف نفسه عبر هذا الأمر
            if (global.conn.user.jid != conn.user.jid) {
                if (i < 0) return
                
                resp = `🌑 *تم إيقاف البوت الفرعي مؤقتاً.* \n\n> ✨ إذا أردت العودة للعمل مرة أخرى، استخدم الأمر: \n> \`${usedPrefix}serbot\` أو استخدم *التوكن* الخاص بك.`
                
                await conn.sendMessage(m.chat, {text: resp}, {quoted: m})
                
                // إنهاء العمليات وقطع الاتصال
                conn.ev.removeAllListeners()
                conn.ws.close()
                conn.isInit = false
                global.conns.splice(i, 1)
                return
            } else {
                return m.reply('🌑 *لا يمكنك إيقاف البوت الأساسي باستخدام هذا الأمر.*')
            }
        }
    } else {
        resp = '🌑 *هذا الأمر مخصص فقط لمستخدمي البوتات الفرعية (Sub-Bots).* '
        return conn.sendMessage(m.chat, {text: resp}, {quoted: m})
    }
} catch (e) {
    resp = '❌ *حدث خطأ أثناء محاولة إيقاف البوت الفرعي.*'
    console.log('Error: ', e)
    return conn.sendMessage(m.chat, {text: resp}, {quoted: m})
}
}

handler.help = ['stop']
handler.tags = ['jadibot']
// أوامر التشغيل: stop، إيقاف، ايقاف
handler.command = /^(berhenti|stop|detener|إيقاف|ايقاف|ايقاف_البوتات)$/i
handler.private = true // يعمل في الخاص فقط

export default handler
