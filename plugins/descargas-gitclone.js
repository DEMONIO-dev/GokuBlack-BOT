import fetch from 'node-fetch'

const regex = /(?:https|git)(?::\/\/|@)github\.com[\/:]([^\/:]+)\/(.+)/i

let handler = async (m, { conn, args, usedPrefix, command }) => {
    let name = await conn.getName(m.sender)
    
    // التحقق من وجود الرابط
    if (!args[0]) throw `🥊 *يا ${name}، يرجى إدخال رابط مستودع GitHub!*\n\n*مثال:*\n${usedPrefix + command} https://github.com/User/Repo`

    // التحقق من صحة رابط جيت هاب
    if (!regex.test(args[0])) throw `❌ *عذراً يا ${name}، هذا الرابط ليس رابط GitHub صالحاً.*`

    m.react('⏳')

    try {
        let [_, user, repo] = args[0].match(regex) || []
        repo = repo.replace(/.git$/, '')
        let url = `https://api.github.com/repos/${user}/${repo}/zipball`
        
        // جلب معلومات الملف
        let response = await fetch(url, { method: 'HEAD' })
        let filename = response.headers.get('content-disposition')?.match(/attachment; filename=(.*)/)?.[1] || `${repo}.zip`

        await m.reply(`🚀 *جاري تحميل المستودع وضغطه يا ${name}... انتظر قليلاً.*`)

        // إرسال الملف المضغوط
        await conn.sendFile(m.chat, url, filename, null, m)
        await m.react('✅')

    } catch (e) {
        console.log(e)
        m.reply(`❌ *فشل تحميل المستودع. تأكد أن المستودع عام (Public) وليس خاصاً.*`)
        handler.limit = 0 // عدم خصم نقاط في حال الفشل
    }
}

handler.help = ['gitclone <url>']
handler.tags = ['downloader']
handler.command = /^(gitclone|clonarepo|جيت|تحميل_مستودع)$/i
handler.limit = 2
handler.level = 2 // تقليل الليفل لزيادة التفاعل
handler.register = true

export default handler
