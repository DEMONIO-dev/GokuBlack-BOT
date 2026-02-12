import { fileURLToPath } from 'url'
import path from 'path'
import fs from 'fs'
import ws from 'ws'

async function handler(m, {conn, usedPrefix, command}) {
    // تحديد مسارات المجلدات
    const __filename = fileURLToPath(import.meta.url)
    const __dirname = path.dirname(__filename)
    const carpetaBase = path.resolve(__dirname, '..', 'GataJadiBot')
    
    // حساب عدد الجلسات المخزنة في السيرفر
    const cantidadCarpetas = fs?.readdirSync(carpetaBase, {withFileTypes: true}).filter((item) => item?.isDirectory())?.length || 0

    // وقت تشغيل السيرفر الأساسي
    let _uptime = process.uptime() * 1000
    let uptime = convertirMs(_uptime)

    // جلب قائمة البوتات الفرعية المتصلة حالياً
    const users = [
        ...new Set([...global.conns.filter((conn) => conn.user && conn.ws.socket && conn.ws.socket.readyState !== ws.CLOSED).map((conn) => conn)])
    ]

    const message = users.map((v, index) => {
        const botConfig = global.db.data.users[v.user.jid] || {}
        
        // تطبيق شروط المنشن (مخفي/ظاهر) بناءً على طلبك
        let botNumber
        if (botConfig.privacy) {
            botNumber = '「 مخفي لحماية الخصوصية 」'
        } else {
            botNumber = `wa.me/${v.user.jid.replace(/[^0-9]/g, '')}?text=${usedPrefix}serbot%20code`
        }

        const prestarStatus = botConfig.privacy ? '' : (botConfig.prestar ? '✅ متاح للإضافة للمجموعات' : '')

        return `👤 \`[${index + 1}]\` *${v.user.name || global.db.data.users[v.user.jid]?.name || 'مستخدم مجهول'}*
⏱️ *وقت التشغيل:* \`\`\`${v.uptime ? convertirMs(Date.now() - v.uptime) : 'غير معروف'}\`\`\`
🌑 *الرابط:* ${botNumber}
${prestarStatus}`
    }).join('\n\n━━━━━━━━━━━━━━\n\n')

    const totalUsers = users.length
    const replyMessage = message.length === 0 
        ? `*لا يوجد بوتات فرعية نشطة حالياً. حاول لاحقاً.*\n🥊 wa.me/${conn.user.jid.replace(/[^0-9]/g, '')}?text=${usedPrefix}serbot` 
        : message

    const responseMessage = `🌑 *قائمة بوتات 𝐆𝐎𝐊𝐔 𝐁𝐋𝐀𝐂𝐊 الفرعية* 🌑

\`يمكنك أن تصبح بوتاً فرعياً وتساعد في نشر القوة!\`

🔄 *إعادة اتصال تلقائية*
📢 *قناة المطور:* _${canal1}_

${totalUsers ? `💠 *البوتات النشطة:* ${totalUsers}\n` : ''}${cantidadCarpetas ? `📁 *إجمالي الجلسات:* ${cantidadCarpetas}\n` : ''}${totalUsers ? `📂 *الجلسات المتصلة:* ${totalUsers}\n` : ''}💻 *وقت تشغيل الخادم:* \`\`\`${uptime}\`\`\`

${replyMessage.trim()}`.trim()

    try {
        await conn.sendMessage(
            m.chat,
            { image: { url: ['https://qu.ax/spUwF.jpeg', 'https://qu.ax/ZfKAD.jpeg', 'https://qu.ax/UKUqX.jpeg'].getRandom() }, caption: responseMessage },
            { quoted: m }
        )
    } catch {
        await conn.sendMessage(m.chat, { text: responseMessage }, { quoted: m })
    }
}

handler.help = ['bots']
handler.tags = ['jadibot']
// أوامر التشغيل: البوتات، القائمة، bots
handler.command = /^(listjadibots|bots|subsbots|البوتات|قائمة_البوتات)$/i

export default handler

function convertirMs(ms) {
    const s = Math.floor(ms / 1000) % 60
    const m = Math.floor(ms / 60000) % 60
    const h = Math.floor(ms / 3600000) % 24
    const d = Math.floor(ms / 86400000)
    return [d > 0 ? `${d} يوم ` : '', `${h} ساعة `, `${m} دقيقة `, `${s} ثانية`].filter(Boolean).join(' و')
}
