import { randomBytes } from 'crypto'

let handler = async (m, { conn, command, usedPrefix, text }) => {
    // التحقق من وجود نص أو رسالة مقتبسة
    if (!text && !m.quoted) return m.reply(`*⚠️ يرجى إدخال نص الرسالة أو الرد على رسالة لإرسالها للخاص.*\n\n*مثال:*\n${usedPrefix + command} أهلاً بك في بوت غوكو بلاك!`)

    let fkontak = {
        key: { participants: '0@s.whatsapp.net', remoteJid: 'status@broadcast', fromMe: false, id: 'Halo' },
        message: {
            contactMessage: {
                vcard: `BEGIN:VCARD\nVERSION:3.0\nN:Sy;Bot;;;\nFN:y\nitem1.TEL;waid=${conn.user.jid.split('@')[0]}:${conn.user.jid.split('@')[0]}\nitem1.X-ABLabel:Ponsel\nEND:VCARD`
            }
        },
        participant: '0@s.whatsapp.net'
    }

    let content = text ? text : m.quoted ? m.quoted.text : ''
    // جلب قائمة المستخدمين من قاعدة البيانات
    let chats = Object.keys(global.db.data.users).filter((user) => user.endsWith('@s.whatsapp.net'))
    
    await m.reply(`*📢 جاري بدء الإرسال الجماعي إلى ${chats.length} مستخدم في الخاص...*`)
    
    let start = new Date().getTime()
    let totalPri = 0

    for (let user of chats) {
        try {
            await new Promise((resolve) => setTimeout(resolve, 2000)) // فاصل 2 ثانية لتجنب الحظر
            await conn.reply(user, `*📢 رِسالة جماعية | GOKU BLACK BOT MD*\n\n` + content, fkontak)
            totalPri++
        } catch (e) {
            console.error(`❌ فشل الإرسال للمستخدم: ${user}`)
        }
        
        // حد أقصى للإرسال في المرة الواحدة (يمكنك تعديله)
        if (totalPri >= 50000) break
    }

    let end = new Date().getTime()
    let timeSpent = Math.floor((end - start) / 1000)
    let timeString = timeSpent >= 60 
        ? `${Math.floor(timeSpent / 60)} دقيقة و ${timeSpent % 60} ثانية` 
        : `${timeSpent} ثانية`

    await m.reply(`*✅ اكتمل الإرسال الجماعي!*\n\n*👤 تم الإرسال إلى:* ${totalPri} مستخدم\n*⏱️ الوقت المستغرق:* ${timeString}`)
}

handler.help = ['broadcastchats', 'bcchats']
handler.tags = ['owner']
// تعريب الأوامر
handler.command = /^(اذاعة_خاص|نشر_خاص|broadcastchats?|bcc(hats?)?)$/i
handler.owner = true

export default handler
