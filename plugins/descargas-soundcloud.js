import axios from 'axios'

let handler = async (m, { command, args, text, usedPrefix, conn }) => {
    let name = await conn.getName(m.sender)
    
    if (!text) throw `🥊 *يا ${name}، يرجى إدخال اسم الأغنية للبحث عنها في SoundCloud!*`

    await m.react('🎧')

    try {
        // إذا كان المستخدم يطلب التحميل المباشر لرابط
        if (command.toLowerCase() === 'soundcloudr' || text.includes('soundcloud.com')) {
            let link = text.includes('soundcloudr') ? args[0] : text
            
            const { data: api } = await axios.get(`${apis}/download/soundcloud?url=${encodeURIComponent(link)}`, { timeout: 25000 })

            if (!api?.status || !api?.data?.download) throw new Error('فشل جلب رابط التحميل')

            const { download: ddlink, title: ddname, image: portada, author: autor } = api.data

            let cap = `✨ *جاري تحميل أغنيتك يا ${name}...*\n\n🎵 *العنوان:* ${ddname}\n👤 *الفنان:* ${autor || 'غير معروف'}\n🚀 *GOKU BLACK BOT MD*`
            
            await conn.sendMessage(m.chat, { image: { url: portada }, caption: cap }, { quoted: m })

            return await conn.sendMessage(m.chat, {
                audio: { url: ddlink },
                fileName: `${ddname}.mp3`,
                mimetype: 'audio/mpeg',
                contextInfo: {
                    externalAdReply: {
                        title: ddname,
                        body: autor || 'SoundCloud Downloader',
                        renderLargerThumbnail: true,
                        showAdAttribution: false,
                        mediaType: 1,
                        thumbnailUrl: portada,
                        sourceUrl: link
                    }
                }
            }, { quoted: m })
        }

        // نظام البحث المباشر (لأنه الأسرع والأكثر استقراراً حالياً)
        let searchApi = `https://api.dorratz.com/v2/soundcloud?q=${encodeURIComponent(text)}`
        const res = await axios.get(searchApi)
        const data = res.data

        if (!data || data.length === 0) throw 'لم يتم العثور على نتائج'

        // اختيار النتيجة الأولى تلقائياً للتحميل (أو يمكنك تخصيصها لعرض خيارات)
        let firstResult = data[0].url || data[0].link
        let trackName = data[0].title

        await m.reply(`🔍 *بحثت لك عن:* ${text}\n🎵 *وجدت:* ${trackName}\n⏳ *جاري المعالجة...*`)
        
        // إعادة توجيه الأمر للتحميل
        return conn.reply(m.chat, `${usedPrefix}soundcloudr ${firstResult}`, m)

    } catch (e) {
        console.log(e)
        m.reply(`❌ *عذراً يا ${name}، حدث خطأ أثناء معالجة طلبك. تأكد من اسم الأغنية أو الرابط.*`)
    }
}

handler.help = ['soundcloud']
handler.tags = ['downloader']
handler.command = /^(soundcloud|soundcloudr|ساوند)$/i
handler.limit = 1
handler.register = true

export default handler
