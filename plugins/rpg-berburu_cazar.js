let handler = async (m, { conn, usedPrefix }) => {
    let user = global.db.data.users[m.sender]
    let fkontak = {
        key: { participant: '0@s.whatsapp.net', remoteJid: 'status@broadcast', fromMe: false, id: 'GOKU_BLACK_HUNT' },
        message: {
            contactMessage: {
                vcard: `BEGIN:VCARD\nVERSION:3.0\nN:Sy;GOKU BLACK;;;\nFN:GOKU BLACK\nitem1.TEL;waid=${m.sender.split('@')[0]}:${m.sender.split('@')[0]}\nitem1.X-ABLabel:Ponsel\nEND:VCARD`
            }
        },
        participant: '0@s.whatsapp.net'
    }

    // التحقق من وقت الراحة (45 دقيقة)
    let cooldown = 2700000
    let time = user.lastberburu + cooldown
    if (new Date() - user.lastberburu < cooldown) {
        return conn.reply(
            m.chat,
            `⏳ *أنت متعب جداً من الصيد السابق!* \n\nيرجى الراحة قليلاً لتستعيد نشاطك. \n⏱️ الوقت المتبقي: *${clockString(time - new Date())}*`,
            fkontak,
            m
        )
    }

    // توليد أرقام عشوائية للصيد
    let randoms = Array.from({ length: 12 }, () => Math.floor(Math.random() * 5))
    let emojis = ['🪚', '⛏️', '🧨', '💣', '🔫', '🔪', '🗡️', '🏹', '🦾', '🥊', '🧹', '🔨', '🛻']
    let randomAr = Array.from({ length: 12 }, () => emojis.getRandom())

    let hsl = `
*✧ 🎯 نتائج رحلة الصيد لـ @${m.sender.split('@')[0]} ✧*

 *🐂 ثور: ${randomAr[0]} ${randoms[0]}*			 *🐃 جاموس: ${randomAr[6]} ${randoms[6]}*
 *🐅 نمر: ${randomAr[1]} ${randoms[1]}*			 *🐮 بقرة: ${randomAr[7]} ${randoms[7]}*
 *🐘 فيل: ${randomAr[2]} ${randoms[2]}*			 *🐒 قرد: ${randomAr[8]} ${randoms[8]}*
 *🐐 ماعز: ${randomAr[3]} ${randoms[3]}*			 *🐗 خنزير بري: ${randomAr[9]} ${randoms[9]}*
 *🐼 باندا: ${randomAr[4]} ${randoms[4]}*			 *🐖 خنزير: ${randomAr[10]} ${randoms[10]}*
 *🐊 تمساح: ${randomAr[5]} ${randoms[5]}*		    *🐓 دجاج: ${randomAr[11]} ${randoms[11]}*`.trim()

    // تحديث قاعدة البيانات
    user.banteng += randoms[0]
    user.harimau += randoms[1]
    user.gajah += randoms[2]
    user.kambing += randoms[3]
    user.panda += randoms[4]
    user.buaya += randoms[5]
    user.kerbau += randoms[6]
    user.sapi += randoms[7]
    user.monyet += randoms[8]
    user.babihutan += randoms[9]
    user.babi += randoms[10]
    user.ayam += randoms[11]

    // وظيفة التحميل والتحريك (Loading Effect)
    async function loading() {
        let name = `@${m.sender.split('@')[0]}`
        let stages = [
            `${name} *🏹 جاري البحث عن معدات الصيد والأسلحة...*`,
            `${name} *🚙 الانطلاق إلى موقع الصيد السري!!*`,
            `${name} *🕵️ جاري تتبع أثر الحيوانات في الغابة...*`,
            `${name} *🎯 تم تحديد الأهداف!! جاري إطلاق النار...*`
        ]

        let { key } = await conn.sendMessage(m.chat, { text: stages[0], mentions: [m.sender] }, { quoted: m })

        for (let i = 1; i < stages.length; i++) {
            await new Promise(resolve => setTimeout(resolve, 3000))
            await conn.sendMessage(m.chat, { text: stages[i], edit: key, mentions: [m.sender] }, { quoted: m })
        }

        await new Promise(resolve => setTimeout(resolve, 2000))
        await conn.sendMessage(m.chat, { text: hsl, edit: key, mentions: [m.sender] }, { quoted: m })
    }

    loading()
    user.lastberburu = new Date() * 1
}

handler.help = ['caza']
handler.tags = ['rpg']
handler.command = /^(hunt|berburu|caza(r)?|صيد|اصطاد)$/i
handler.register = true

export default handler

function clockString(ms) {
    let h = Math.floor(ms / 3600000)
    let m = Math.floor(ms / 60000) % 60
    let s = Math.floor(ms / 1000) % 60
    return [h, m, s].map(v => v.toString().padStart(2, 0)).join(':')
}
