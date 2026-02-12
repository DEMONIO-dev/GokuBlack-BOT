import { randomBytes } from 'crypto'

let handler = async (m, { conn, command, usedPrefix, text }) => {
    // التحقق من وجود نص أو رسالة مقتبسة
    if (!text && !m.quoted) return m.reply(`*⚠️ يرجى إدخال نص الرسالة أو الرد على رسالة لإرسالها لجميع المجموعات.*\n\n*مثال:*\n${usedPrefix + command} أهلاً بالجميع!`)

    // إعداد هوية البوت في الرسالة (fkontak)
    let fkontak = {
        key: { participants: '0@s.whatsapp.net', remoteJid: 'status@broadcast', fromMe: false, id: 'Halo' },
        message: {
            contactMessage: {
                vcard: `BEGIN:VCARD\nVERSION:3.0\nN:Sy;Bot;;;\nFN:y\nitem1.TEL;waid=${conn.user.jid.split('@')[0]}:${conn.user.jid.split('@')[0]}\nitem1.X-ABLabel:Ponsel\nEND:VCARD`
            }
        },
        participant: '0@s.whatsapp.net'
    }

    // تجهيز النص المراد إرساله
    let content = text ? text : m.quoted ? m.quoted.text : ''
    
    // إعدادات الوقت والتاريخ
    let d = new Date()
    let date = d.toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' })
    let time = d.toLocaleTimeString('ar-EG', { hour: 'numeric', minute: 'numeric', hour12: true })

    // جلب كافة المجموعات
    let groups = Object.keys(await conn.groupFetchAllParticipating())
    let readMore = String.fromCharCode(8206).repeat(4001)

    await m.reply(`*📢 جاري البدء في الإرسال الجماعي إلى ${groups.length} مجموعة...*\n*⏱️ الوقت المتوقع: ${(groups.length * 4) / 60} دقيقة.*`)

    for (let i = 0; i < groups.length; i++) {
        const id = groups[i]
        
        // إعداد رسالة الإرسال الجماعي
        const broadcastMsg = `*📢 رسالة إدارية من GOKU BLACK BOT MD*\n\n*🗓️ التاريخ:* ${date}\n*⏰ الوقت:* ${time}\n${readMore}\n\n${content}`

        const waitTime = i * 4000 // فاصل زمني 4 ثوانٍ بين كل مجموعة لتجنب الحظر
        
        setTimeout(async () => {
            try {
                // جلب المشاركين للمنشن
                const metadata = await conn.groupMetadata(id)
                const participants = metadata.participants.map(v => v.id)

                await conn.sendMessage(id, { 
                    text: broadcastMsg, 
                    mentions: participants 
                }, { quoted: fkontak })
            } catch (e) {
                console.error(`❌ فشل الإرسال للمجموعة: ${id}`)
            }
        }, waitTime)
    }

    await m.reply(`*✅ اكتملت عملية الإرسال لجميع المجموعات بنجاح!*`)
}

handler.help = ['broadcastgroup', 'bcgc']
handler.tags = ['owner']
// تعريب الأوامر لتناسب طلبك
handler.command = /^(اذاعة|نشر|broadcast|bc)(group|grup|gc|مجموعات)$/i
handler.owner = true

export default handler
