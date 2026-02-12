import axios from 'axios'
import cheerio from 'cheerio'
import fetch from 'node-fetch'

let handler = async (m, { conn, args, usedPrefix, command }) => {
    let name = await conn.getName(m.sender)
    let username = args[0]?.replace(/^@/, '')

    if (!username) throw `🥊 *يا ${name}، يرجى إدخال اسم مستخدم إنستغرام لفحصه!*\n\n*مثال:*\n${usedPrefix + command} goku_black_bot`

    await m.react('🔍')

    try {
        // المحاولة الأولى باستخدام API Dorratz
        const apiUrl = `https://api.dorratz.com/tools/igstalk?username=${encodeURIComponent(username)}`
        const apiResponse = await fetch(apiUrl)
        const res = await apiResponse.json()
        
        if (!res || !res.data) throw 'خطأ في المصدر الأول'
        
        const profile = res.data
        let txt = `🥊 *GOKU BLACK - INSTA STALK* 🥊\n`
        txt += `━━━━━━━━━━━━━━━━━━━━━━\n`
        txt += `✨ *الاسم:* ${profile.full_name || 'لا يوجد'}\n`
        txt += `👤 *اليوزر:* ${profile.username}\n`
        txt += `👥 *المتابعين:* ${profile.followers}\n`
        txt += `🏃 *يتابع:* ${profile.following}\n`
        txt += `📮 *المنشورات:* ${profile.posts}\n`
        txt += `✅ *موثق:* ${profile.verified ? 'نعم' : 'لا'}\n`
        txt += `🔒 *حساب خاص:* ${profile.private ? 'نعم' : 'لا'}\n`
        txt += `📝 *البايو:* ${profile.biography || 'لا يوجد'}\n`
        txt += `━━━━━━━━━━━━━━━━━━━━━━\n`
        txt += `🔗 *الرابط:* instagram.com/${profile.username}`

        await conn.sendFile(m.chat, profile.profile_picture, 'profile.jpg', txt, m)
        await m.react('✅')

    } catch (error) {
        try {
            // المحاولة الثانية باستخدام Scraping (Dumpor)
            let res = await igstalk(username)
            let iggs = `🥊 *GOKU BLACK - INSTA STALK* 🥊\n`
            iggs += `━━━━━━━━━━━━━━━━━━━━━━\n`
            iggs += `✨ *الاسم:* ${res.fullname}\n`
            iggs += `👤 *اليوزر:* ${res.username}\n`
            iggs += `👥 *المتابعين:* ${res.followers}\n`
            iggs += `🏃 *يتابع:* ${res.following}\n`
            iggs += `📮 *المنشورات:* ${res.post}\n`
            iggs += `📝 *البايو:* ${res.bio}\n`
            iggs += `━━━━━━━━━━━━━━━━━━━━━━\n`
            
            await conn.sendFile(m.chat, res.profile, 'error.jpg', iggs, m)
            await m.react('✅')
        } catch (e) {
            console.log(e)
            m.reply(`❌ *عذراً يا ${name}، لم أتمكن من العثور على هذا الحساب. تأكد من الاسم الصحيح.*`)
        }
    }
}

handler.help = ['igstalk']
handler.tags = ['downloader', 'tools']
handler.command = /^(igstalk|فحص|حساب|igver)$/i

export default handler

async function igstalk(Username) {
    return new Promise((resolve, reject) => {
        axios.get('https://dumpor.com/v/' + Username, {
            headers: {
                'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/96.0.4664.110 Safari/537.36'
            }
        }).then((res) => {
            const $ = cheerio.load(res.data)
            const result = {
                profile: $('#user-page > div.user > div.row > div > div.user__img').attr('style')?.replace(/(background-image: url\(\'|\'\);)/gi, '') || '',
                fullname: $('#user-page > div.user > div > div.col-md-4.col-8.my-3 > div > a > h1').text().trim(),
                username: $('#user-page > div.user > div > div.col-md-4.col-8.my-3 > div > h4').text().trim(),
                post: $('#user-page > div.user > div > div.col-md-4.col-8.my-3 > ul > li:nth-child(1)').text().replace(' Posts', '').trim(),
                followers: $('#user-page > div.user > div > div.col-md-4.col-8.my-3 > ul > li:nth-child(2)').text().replace(' Followers', '').trim(),
                following: $('#user-page > div.user > div > div.col-md-4.col-8.my-3 > ul > li:nth-child(3)').text().replace(' Following', '').trim(),
                bio: $('#user-page > div.user > div > div.col-md-5.my-3 > div').text().trim()
            }
            resolve(result)
        }).catch(reject)
    })
}
