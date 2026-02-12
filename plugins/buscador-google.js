import google from 'google-it'
import axios from 'axios'
import fetch from 'node-fetch'

let handler = async (m, {conn, command, args, usedPrefix}) => {
    const text = args.join` `
    if (!text) throw `*⚠️ ماذا تريد أن تبحث عنه في جوجل؟*\n\n*مثال:*\n${usedPrefix + command} غوكو بلاك`

    try {
        await m.reply('⌛ *جاري البحث في جوجل وإلتقاط صورة للموقع...*')
        
        // محاولة جلب النتائج من المحرك الأول
        const res = await fetch(`${apis}/search/googlesearch?query=${encodeURIComponent(text)}`)
        const data = await res.json()

        if (data.status && data.data && data.data.length > 0) {
            let teks = `🔍 *نتائج بحث جوجل لـ:* ${text}\n\n`
            for (let result of data.data) {
                teks += `*◎ ${result.title}*\n🔗 _${result.url}_\n📝 _${result.description}_\n\n┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈\n\n`
            }

            // لقطة شاشة لصفحة البحث (Screenshot)
            const ss = `https://image.thum.io/get/fullpage/https://google.com/search?q=${encodeURIComponent(text)}`
            
            await conn.sendFile(m.chat, ss, 'google.png', teks, m)
            m.react('✅')
        }
    } catch {
        try {
            // محرك بحث احتياطي في حال فشل الأول
            google({query: text}).then(async (res) => {
                let teks = `🔍 *نتائج بحث جوجل (محرك احتياطي):* ${text}\n\n`
                for (let g of res) {
                    teks += `*◎ ${g.title}*\n🔗 _${g.link}_\n📝 _${g.snippet}_\n\n┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈\n\n`
                }
                const ss = `https://image.thum.io/get/fullpage/https://google.com/search?q=${encodeURIComponent(text)}`
                await conn.sendFile(m.chat, ss, 'google.png', teks, m)
            })
        } catch (e) {
            throw `*❌ عذراً، لم أتمكن من الحصول على نتائج حالياً.*`
        }
    }
}

handler.help = ['google', 'بحث'].map((v) => v + ' <البحث>')
handler.tags = ['internet']
handler.command = /^(google|بحث|جوجل)$/i
handler.register = true
handler.limit = 1

export default handler
