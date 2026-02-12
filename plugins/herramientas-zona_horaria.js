import moment from 'moment-timezone'

let handler = async (m, {conn}) => {
    // توقيت الدول العربية والعالمية
    const sau = moment().tz('Asia/Riyadh').format('DD/MM HH:mm')
    const egy = moment().tz('Africa/Cairo').format('DD/MM HH:mm')
    const mor = moment().tz('Africa/Casablanca').format('DD/MM HH:mm')
    const alg = moment().tz('Africa/Algiers').format('DD/MM HH:mm')
    const uae = moment().tz('Asia/Dubai').format('DD/MM HH:mm')
    const irq = moment().tz('Asia/Baghdad').format('DD/MM HH:mm')
    const pal = moment().tz('Asia/Gaza').format('DD/MM HH:mm')
    
    // دول إضافية (عالمية)
    const esp = moment().tz('Europe/Madrid').format('DD/MM HH:mm')
    const usa = moment().tz('America/New_York').format('DD/MM HH:mm')
    const mex = moment().tz('America/Mexico_City').format('DD/MM HH:mm')
    const arg = moment().tz('America/Argentina/Buenos_Aires').format('DD/MM HH:mm')
    const bra = moment().tz('America/Sao_Paulo').format('DD/MM HH:mm')
    const jpn = moment().tz('Asia/Tokyo').format('DD/MM HH:mm')

    let clockText = `
🌑 *مواقيت العالم - GOKU BLACK* 🌑

🇸🇦 *السعودية* : ${sau}
🇪🇬 *مصر* : ${egy}
🇲🇦 *المغرب* : ${mor}
🇩🇿 *الجزائر* : ${alg}
🇦🇪 *الإمارات* : ${uae}
🇮🇶 *العراق* : ${irq}
🇵🇸 *فلسطين* : ${pal}
━━━━━━━━━━━━━━
🇪🇸 *إسبانيا* : ${esp}
🇺🇸 *نيويورك* : ${usa}
🇲🇽 *المكسيك* : ${mex}
🇦🇷 *الأرجنتين* : ${arg}
🇧🇷 *البرازيل* : ${bra}
🇯🇵 *اليابان* : ${jpn}

> *توقيت الخادم الحالي (السيرفر):*
> *[ ${Intl.DateTimeFormat().resolvedOptions().timeZone} ]*
> *${moment().tz(Intl.DateTimeFormat().resolvedOptions().timeZone).format('DD/MM/YY HH:mm:ss')}*`.trim()

    await conn.sendMessage(m.chat, { text: clockText }, { quoted: m })
}

handler.help = ['الوقت']
handler.tags = ['info']
// الأوامر المستجيبة: وقت، مواقيت، horario
handler.command = /^(horario|وقت|مواقيت|الساعة)$/i

export default handler
