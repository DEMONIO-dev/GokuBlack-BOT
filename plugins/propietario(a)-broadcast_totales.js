import { randomBytes } from 'crypto'

let handler = async (m, {conn, command, participants, usedPrefix, text}) => {
    // التحقق من النص أو الرسالة المقتبسة
    if (!text && !m.quoted) return m.reply(`*⚠️ يرجى إدخال نص الرسالة أو الرد على رسالة لنشرها للجميع (عام).*\n\n*مثال:*\n${usedPrefix + command} رسالة هامة للجميع!`)

    let fkontak = {
        key: {participants: '0@s.whatsapp.net', remoteJid: 'status@broadcast', fromMe: false, id: 'Halo'},
        message: {
            contactMessage: {
                vcard: `BEGIN:VCARD\nVERSION:3.0\nN:Sy;Bot;;;\nFN:y\nitem1.TEL;waid=${conn.user.jid.split('@')[0]}:${conn.user.jid.split('@')[0]}\nitem1.X-ABLabel:Ponsel\nEND:VCARD`
            }
        },
        participant: '0@s.whatsapp.net'
    }

    let content = text ? text : m.quoted ? m.quoted.text : ''
    let groups = Object.keys(await conn.groupFetchAllParticipating())
    let chats = Object.keys(global.db.data.users).filter((user) => user.endsWith('@s.whatsapp.net'))
    
    await m.reply(`*📢 جاري بدء الإرسال العام (مجموعات + خاص)...*`)
    
    let start = new Date().getTime()
    let totalSentPrivate = 0

    // أولاً: الإرسال للمجموعات
    for (let i = 0; i < groups.length; i++) {
        const group = groups[i]
        const delayMs = i * 4000 // فاصل 4 ثوانٍ للمجموعات
        setTimeout(async () => {
            try {
                const metadata = await conn.groupMetadata(group)
                const groupParticipants = metadata.participants.map(v => v.id)
                await conn.reply(group, `*📢 إعلان عام | GOKU BLACK*\n\n` + content, {mentions: groupParticipants}, {quoted: fkontak})
            } catch (e) { console.error(`خطأ في مجموعة: ${group}`) }
        }, delayMs)
    }

    // ثانياً: الإرسال للأفراد (الخاص)
    for (let user of chats) {
        await new Promise((resolve) => setTimeout(resolve, 2000)) // فاصل ثانيتين للأفراد
        try {
            await conn.reply(user, `*📢 إعلان عام | GOKU BLACK*\n\n` + content, fkontak)
            totalSentPrivate++
        } catch (e) { console.error(`خطأ في الخاص للمستخدم: ${user}`) }
        
        if (totalSentPrivate >= 500000) break
    }

    let end = new Date().getTime()
    let timeSpent = Math.floor((end - start) / 1000)
    let timeString = timeSpent >= 60 
        ? `${Math.floor(timeSpent / 60)} دقيقة و ${timeSpent % 60} ثانية` 
        : `${timeSpent} ثانية`

    // رسالة التقرير النهائي باللغة العربية
    let report = `✅ *اكتمل الإرسال العام بنجاح!*

📊 *الإحصائيات:*
👤 *عدد الأفراد:* ${chats.length}
👥 *عدد المجموعات:* ${groups.length}
✨ *الإجمالي:* ${chats.length + groups.length}

⏱️ *الوقت المستغرق:* ${timeString}`

    await m.reply(report)
}

handler.help = ['broadcastall']
handler.tags = ['owner']
// تعريب الأوامر
handler.command = /^(نشر_عام|اذاعة_عامة|comunicar|comunicado|broadcastall|bc)$/i
handler.owner = true

export default handler

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
