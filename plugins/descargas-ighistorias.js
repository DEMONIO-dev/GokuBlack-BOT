import axios from 'axios'
import fetch from 'node-fetch'

let handler = async (m, {conn, args, usedPrefix, command}) => {
    let name = await conn.getName(m.sender)
    
    // التحقق من إدخال اسم المستخدم
    if (!args[0]) throw `🥊 *يا ${name}، يرجى إدخال اسم مستخدم إنستغرام لتحميل القصص (Stories)!*\n\n*مثال:*\n${usedPrefix + command} goku_black_bot`

    await m.react('⏳')
    await m.reply(`⏳ *جاري جلب القصص الحالية لـ @${args[0]}.. انتظر قليلاً*`)

    try {
        // استخدام API لجلب القصص
        const res = await fetch(`https://api.lolhuman.xyz/api/igstory/${args[0]}?apikey=${lolkeysapi}`)
        let anu = await res.json()
        let anuku = anu.result

        if (!anuku || anuku.length === 0) {
            return m.reply(`❌ *عذراً يا ${name}، لا توجد قصص (Stories) متاحة لهذا الحساب حالياً، أو أن الحساب خاص.*`)
        }

        for (let i of anuku) {
            let resHead = await axios.head(i)
            let mime = resHead.headers['content-type']
            
            if (/image/.test(mime)) {
                await conn.sendFile(m.chat, i, 'story.jpg', `✅ *تم تحميل الصورة بواسطة GOKU BLACK*`, m)
            } else if (/video/.test(mime)) {
                await conn.sendFile(m.chat, i, 'story.mp4', `✅ *تم تحميل الفيديو بواسطة GOKU BLACK*`, m)
            }
        }
        
        await m.react('✅')

    } catch (e) {
        console.log(e)
        m.reply(`❌ *حدث خطأ أثناء جلب القصص. تأكد من صحة اسم المستخدم أو حاول لاحقاً.*`)
    }
}

handler.help = ['igstory']
handler.tags = ['downloader']
handler.command = /^(igstory|ighistoria|ستوري|قصص)$/i
handler.limit = 3
handler.register = true

export default handler
