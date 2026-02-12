let { generateWAMessageFromContent } = (await import(global.baileys)).default
import { performance } from 'perf_hooks'
import fs from 'fs'
import moment from 'moment-timezone'
import fetch from 'node-fetch'

let handler = async (m, { conn, usedPrefix: _p }) => {
    // جلب معلومات السورس من GitHub (يمكنك تغيير الرابط لرابط مستودعك)
    const res = await fetch('https://api.github.com/repos/DEMONIO/GOKU-BLACK-BOT-MD')
    const json = await res.json()

    function kyun(seconds) {
        function pad(s) {
            return (s < 10 ? '0' : '') + s
        }
        var days = Math.floor(seconds / (24 * 60 * 60))
        var hours = Math.floor((seconds % (24 * 60 * 60)) / (60 * 60))
        var minutes = Math.floor((seconds % (60 * 60)) / 60)
        var seconds = Math.floor(seconds % 60)

        return `🌟 *سورس GOKU BLACK BOT* 🌟

*» 📋 الاسم:* ${json?.name || 'GOKU-BLACK-BOT-MD'}
*» 👁️ الزوار:* ${json?.watchers_count || '-'}
*» ⏳ التحديث:* ${json?.updated_at ? moment(json.updated_at).format('DD/MM/YY - HH:mm:ss') : '-'}
*» 🔗 الرابط:* ${json?.html_url || 'https://github.com/DEMONIO/GOKU-BLACK-BOT-MD'}

*فروع:* ${json?.forks_count || '-'} · *نجوم:* ${json?.stargazers_count || '-'} · *بلاغات:* ${json?.open_issues_count || '-'}

*⏰ وقت التشغيل (ACTIVE TIME):*
 \t${pad(days)} يوم\t ${pad(hours)} ساعة ${pad(minutes)} دقيقة ${pad(seconds)} ثانية \t\n`
    }

    const runtime = process.uptime()
    const teks = `${kyun(runtime)}`
    
    // إرسال الرسالة بتنسيق الطلب (Order Message) الاحترافي
    let prep = generateWAMessageFromContent(
        m.chat,
        {
            orderMessage: {
                itemCount: -10062007,
                status: 500,
                surface: 999,
                message: teks,
                description: 'GOKU BLACK SYSTEM',
                orderTitle: '𝐃𝐄𝐌𝐎𝐍𝐈𝐎 🌑🔥',
                token: '9',
                curreyCode: 'DZD', // العملة الجزائرية للفخامة
                totalCurrencyCode: '🌑',
                totalAmount1000: '1000000',
                sellerJid: '213666885817@s.whatsapp.net',
                thumbnail: gataImg
            }
        },
        { contextInfo: null, quoted: m }
    )
    
    conn.relayWAMessage(prep)
}

handler.help = ['runtime', 'sc']
handler.tags = ['info']
// أوامر التشغيل: وقت_التشغيل، سورس، نشط، sc
handler.command = /^(runtime|sc|activo|وقت_التشغيل|سورس|نشط)$/i

export default handler
