import axios from 'axios'

var handler = async (m, {conn, text, usedPrefix, command}) => {
    // التحقق من إدخال اسم المستخدم
    if (!text) return m.reply(`*⚠️ تنبيه:* يرجى إدخال اسم مستخدم GitHub.\n\n*مثال:* ${usedPrefix + command} DEMONIO`)

    try {
        // جلب البيانات من الدالة
        let res = await githubstalk(text)
        
        let githubText = `*⬤── 「 فحص حساب GITHUB 」 ──⬤*\n\n`
        githubText += `*👤 المستخدم:* ${res.username} (${res.nickname || 'لا يوجد اسم'})\n`
        githubText += `*📝 السيرة:* ${res.bio || 'لا توجد سيرة'}\n`
        githubText += `*🏢 الشركة:* ${res.company || 'غير محدد'}\n`
        githubText += `*📧 البريد:* ${res.email || 'مخفي'}\n`
        githubText += `*📦 المستودعات:* ${res.public_repo}\n`
        githubText += `*👥 المتابَعين:* ${res.following}\n`
        githubText += `*👥 المتابِعين:* ${res.followers}\n`
        githubText += `*🌐 الموقع:* ${res.blog || 'لا يوجد'}\n`
        githubText += `*📍 الموقع الجغرافي:* ${res.location || 'غير معروف'}\n\n`
        githubText += `*🔗 الرابط:* ${res.url}\n\n`
        githubText += `*GOKU BLACK BOT MD*`

        // إرسال صورة الملف الشخصي مع المعلومات
        await conn.sendFile(m.chat, res.profile_pic, 'github.jpg', githubText, m)

    } catch (e) {
        console.log(e)
        m.reply(`❌ *خطأ:* لم يتم العثور على هذا المستخدم أو حدث مشكلة في الاتصال.`)
    }
}

handler.help = ['githubstalk']
handler.tags = ['internet']
// إضافة "جيت" و "بحث_جيت" كأوامر عربية
handler.command = /^(githubstalk|جيت|جيت_هاب|بحث_جيت)$/i

export default handler

// دالة جلب البيانات من API الخاص بـ GitHub
async function githubstalk(user) {
    try {
        const { data } = await axios.get(`https://api.github.com/users/${user}`)
        return {
            username: data.login,
            nickname: data.name,
            bio: data.bio,
            profile_pic: data.avatar_url,
            url: data.html_url,
            company: data.company,
            blog: data.blog,
            location: data.location,
            email: data.email,
            public_repo: data.public_repos,
            followers: data.followers,
            following: data.following
        }
    } catch (err) {
        throw 'User not found'
    }
}
