import { cpus as _cpus, freemem, totalmem } from 'os'
import util from 'util'
import os from 'os'
import fetch from 'node-fetch'
import osu from 'node-os-utils'
import { performance } from 'perf_hooks'
import { sizeFormatter } from 'human-readable'

let format = sizeFormatter({
    std: 'JEDEC',
    decimalPlaces: 2,
    keepTrailingZeroes: false,
    render: (literal, symbol) => `${literal} ${symbol}B`
})

let handler = async (m, {conn, usedPrefix, command, isRowner}) => {
    try {
        let _muptime
        if (process.send) {
            process.send('uptime')
            _muptime = (await new Promise((resolve) => {
                process.once('message', resolve)
                setTimeout(resolve, 1000)
            })) * 1000
        }

        let muptime = clockString(_muptime)
        const chats = Object.entries(conn.chats).filter(([id, data]) => id && data.isChats)
        const groupsIn = chats.filter(([id]) => id.endsWith('@g.us'))
        const used = process.memoryUsage()
        const cpus = _cpus().map((cpu) => {
            cpu.total = Object.keys(cpu.times).reduce((last, type) => last + cpu.times[type], 0)
            return cpu
        })

        const cpu = cpus.reduce((last, cpu, _, {length}) => {
            last.total += cpu.total
            last.speed += cpu.speed / length
            last.times.user += cpu.times.user
            last.times.nice += cpu.times.nice
            last.times.sys += cpu.times.sys
            last.times.idle += cpu.times.idle
            last.times.irq += cpu.times.irq
            return last
        }, { speed: 0, total: 0, times: { user: 0, nice: 0, sys: 0, idle: 0, irq: 0 } })

        let old = performance.now()
        
        // رسالة انتظار معربة
        await conn.reply(m.chat, `🌑 *جاري فحص سرعة الأكوان...* 🚀`, fkontak, {
            contextInfo: {
                externalAdReply: {
                    title: '𝐆𝐎𝐊𝐔 𝐁𝐋𝐀𝐂𝐊 𝐁𝐎𝐓 𝐌𝐃',
                    body: '⚡ اختبار سرعة الاستجابة',
                    previewType: 0,
                    thumbnail: gataImg,
                    sourceUrl: accountsgb
                }
            }
        })

        let neww = performance.now()
        let speed = (neww - old).toFixed(4)
        
        let caption = `🌑 *إحصائيات سرعة GOKU BLACK* 🌑

⚡ *الاستجابة:* ${speed} ms
⏳ *وقت التشغيل:* ${muptime}

${readMore}
📊 *الدردشات (CHATS):*
• *${groupsIn.length}* ┋ المجموعات
• *${chats.length - groupsIn.length}* ┋ الخاص
• *${chats.length}* ┋ الإجمالي

💻 *الخادم (SERVER):*
🟢 *الرام المستخدمة:* ${format(totalmem() - freemem())}
🔵 *الرام المتاحة:* ${format(freemem())}
⚪ *إجمالي الرام:* ${format(totalmem())}

📡 *المنصة:* \`\`\`${os.platform()}\`\`\`
🖥️ *اسم الجهاز:* _${os.hostname()}_

⚙️ *استهلاك الذاكرة (NodeJS):*
${'```' + Object.keys(used).map((key, _, arr) => `${key.padEnd(Math.max(...arr.map((v) => v.length)), ' ')}: ${format(used[key])}`).join('\n') + '```'}

${cpus[0] ? `🥊 *معلومات المعالج (CPU):*
${cpus[0].model.trim()} (${cpu.speed} MHZ)
${Object.keys(cpu.times).map((type) => `- *${type}:* ${((100 * cpu.times[type]) / cpu.total).toFixed(2)}%`).join('\n')}

🔥 *أنوية المعالج (${cpus.length} Core):*
${cpus.map((cpu, i) => `${i + 1}. ${cpu.model.trim()}`).join('\n')}` : ''}`

        await conn.sendFile(m.chat, gataImg, 'speed.jpg', caption, fkontak, false, {
            contextInfo: {
                forwardingScore: 1,
                isForwarded: true,
                externalAdReply: {
                    title: '𝐒𝐏𝐄𝐄𝐃𝐓𝐄𝐒𝐓 - 𝐆𝐎𝐊𝐔 𝐁𝐋𝐀𝐂𝐊',
                    body: '✨ المطور: 𝐃𝐄𝐌𝐎𝐍𝐈𝐎 🌑',
                    previewType: 0,
                    renderLargerThumbnail: true,
                    thumbnailUrl: 'https://cdn.dorratz.com/files/1738785861212.jpg',
                    sourceUrl: accountsgb
                }
            }
        })

    } catch (e) {
        await conn.reply(m.chat, `❌ *حدث خطأ في النظام:* \n${e}`, m)
        console.log(e)
    }
}

handler.help = ['ping', 'speed']
handler.tags = ['info']
handler.command = /^(ping|speed|سرعة|بنج|سرعه)$/i

export default handler

const more = String.fromCharCode(8206)
const readMore = more.repeat(4001)

function clockString(ms) {
    let d = isNaN(ms) ? '--' : Math.floor(ms / 86400000)
    let h = isNaN(ms) ? '--' : Math.floor(ms / 3600000) % 24
    let m = isNaN(ms) ? '--' : Math.floor(ms / 60000) % 60
    let s = isNaN(ms) ? '--' : Math.floor(ms / 1000) % 60
    return `*${d}* يوم ☀️, *${h}* ساعة 🕐, *${m}* دقيقة ⏰, *${s}* ثانية ⏱️`
}
