import fetch from 'node-fetch'

let handler = async (m, { conn, text, command, usedPrefix }) => {
    let name = await conn.getName(m.sender)
    let user = text.replace(/^@/, '')

    if (!user) throw `🥊 *يا ${name}، يرجى إدخال اسم مستخدم تيك توك (Username) لفحصه!*`

    await m.react('🔍')

    try {
        // المحاولة الأولى: API Dorratz
        const apiUrl = `${apis}/tools/tiktokstalk?q=${encodeURIComponent(user)}`
        const apiResponse = await fetch(apiUrl)
        const delius = await apiResponse.json()

        if (!delius || !delius.result) throw 'خطأ في المصدر الأول'

        const profile = delius.result.users
        const stats = delius.result.stats
        
        let txt = `🥊 *GOKU BLACK - TIKTOK STALK* 🥊\n`
        txt += `━━━━━━━━━━━━━━━━━━━━━━\n`
        txt += `👤 *اليوزر:* ${profile.username}\n`
        txt += `✨ *الاسم:* ${profile.nickname}\n`
        txt += `✅ *موثق:* ${profile.verified ? 'نعم' : 'لا'}\n`
        txt += `━━━━━━━━━━━━━━━━━━━━━━\n`
        txt += `💖 *المتابعين:* ${stats.followerCount.toLocaleString()}\n`
        txt += `❇️ *يتابع:* ${stats.followingCount.toLocaleString()}\n`
        txt += `❤️ *الإعجابات:* ${stats.heartCount.toLocaleString()}\n`
        txt += `🎁 *الفيديوهات:* ${stats.videoCount.toLocaleString()}\n`
        txt += `━━━━━━━━━━━━━━━━━━━━━━\n`
        txt += `📝 *الوصف:* ${profile.signature || 'لا يوجد'}\n`
        txt += `🔗 *الرابط:* ${profile.url || 'لا يوجد'}`

        await conn.sendFile(m.chat, profile.avatarLarger, 'tt.png', txt, m)
        await m.react('✅')

    } catch (e2) {
        try {
            // المحاولة الثانية: LOLHUMAN
            let res = await fetch(`https://api.lolhuman.xyz/api/stalktiktok/${user}?apikey=${lolkeysapi}`)
            let json = await res.json()

            if (!json.status) throw 'خطأ في المصدر الثاني'

            let txt = `🥊 *GOKU BLACK - TIKTOK STALK* 🥊\n`
            txt += `━━━━━━━━━━━━━━━━━━━━━━\n`
            txt += `👤 *اليوزر:* ${json.result.username}\n`
            txt += `✨ *الاسم:* ${json.result.nickname}\n`
            txt += `━━━━━━━━━━━━━━━━━━━━━━\n`
            txt += `✅ *المتابعين:* ${json.result.followers}\n`
            txt += `❇️ *يتابع:* ${json.result.followings}\n`
            txt += `❤️ *الإعجابات:* ${json.result.likes}\n`
            txt += `🎁 *الفيديوهات:* ${json.result.video}\n`
            txt += `━━━━━━━━━━━━━━━━━━━━━━\n`
            txt += `👀 *البايو:* ${json.result.bio || 'لا يوجد'}`

            await conn.sendFile(m.chat, json.result.user_picture, 'tt.jpg', txt, m)
            await m.react('✅')

        } catch (e) {
            console.log(e)
            m.reply(`❌ *عذراً يا ${name}، لم أتمكن من العثور على معلومات لهذا الحساب.*`)
            await m.react('❌')
        }
    }
}

handler.help = ['tiktokstalk']
handler.tags = ['stalk']
handler.command = /^(tiktokstalk|ttstalk|فحص_تيك)$/i
handler.register = true

export default handler
