import fs from 'fs'
import acrcloud from 'acrcloud'

let acr = new acrcloud({
    host: 'identify-eu-west-1.acrcloud.com',
    access_key: 'c33c767d683f78bd17d4bd4991955d81',
    access_secret: 'bvgaIAEtADBTbLwiPGYlxupWqkNGIjT7J9Ag2vIu'
})

let handler = async (m, { conn, usedPrefix, command }) => {
    let q = m.quoted ? m.quoted : m
    let mime = (q.msg || q).mimetype || ''

    if (/audio|video/.test(mime)) {
        // التحقق من مدة المقطع (يفضل أن يكون قصير للتعرف السريع)
        if ((q.msg || q).seconds > 20)
            return m.reply(`*⚠️ تنبيه:* الملف كبير جداً! يرجى إرسال مقطع مدته بين 10 إلى 20 ثانية فقط ليتمكن النظام من التعرف على الموسيقى بدقة.`)

        await m.react('🔍')
        await conn.reply(m.chat, '*⏳ جاري البحث عن اسم الأغنية...*', m)

        let media = await q.download()
        let ext = mime.split('/')[1]
        let filePath = `./tmp/${m.sender}.${ext}`
        
        fs.writeFileSync(filePath, media)
        let res = await acr.identify(fs.readFileSync(filePath))
        let { code, msg } = res.status

        if (code !== 0) {
            fs.unlinkSync(filePath)
            throw `*❌ لم يتم التعرف:* ${msg}`
        }

        let { title, artists, album, genres, release_date } = res.metadata.music[0]
        
        let txt = `
🌑 *نتائج البحث عن الموسيقى* 🌑

• 📌 *العنوان:* ${title}
• 👨‍🎤 *الفنان:* ${artists !== undefined ? artists.map((v) => v.name).join(', ') : 'غير معروف'}
• 💾 *الألبوم:* ${album.name || 'غير معروف'}
• 🌐 *النوع:* ${genres !== undefined ? genres.map((v) => v.name).join(', ') : 'غير معروف'}
• 📆 *تاريخ الإصدار:* ${release_date || 'غير معروف'}

> *GOKU BLACK BOT MD*`.trim()

        fs.unlinkSync(filePath)
        m.reply(txt)
        await m.react('✅')

    } else {
        throw `*⚠️ خطأ في الاستخدام:* يرجى الرد على (صوت) أو (فيديو) باستخدام الأمر لكي أتمكن من معرفة اسم الأغنية.\n\n*مثال:* قم بالرد على المقطع واكتب: *${usedPrefix + command}*`
    }
}

handler.help = ['whatmusic', 'quemusica']
handler.tags = ['tools']
// إضافة أوامر عربية: "اغنيه"، "من_المغني"
handler.command = /^quemusica|quemusicaes|whatmusic|اغنيه|من_المغني$/i

export default handler
