import fetch from 'node-fetch'
import axios from 'axios'

const handler = async (m, {conn, text, args, usedPrefix}) => {
    // التحقق من إدخال الرابط
    if (!args[0]) return conn.reply(m.chat, `*⚠️ تنبيه:* يرجى إدخال رابط الموقع الذي تريد تصويره.\n\n*مثال:* \n*${usedPrefix + command}* https://google.com`, m)

    // إرسال رد فعل الانتظار
    await m.react('📷')

    try {
        // المحاولة الأولى باستخدام thum.io (سريع ومباشر)
        let screenshotUrl = `https://image.thum.io/get/fullpage/${args[0]}`
        await conn.sendMessage(m.chat, { 
            image: { url: screenshotUrl }, 
            caption: `*✅ تم التقاط الصورة بنجاح*\n\n*🌐 الموقع:* ${args[0]}\n\n> *GOKU BLACK BOT MD*` 
        }, { quoted: m })

    } catch (error) {
        try {
            // المحاولة الثانية باستخدام الدالة الاحتياطية (ssweb) في حال فشل الأولى
            let krt = await ssweb(args[0])
            await conn.sendMessage(m.chat, { 
                image: { url: krt.result }, 
                caption: `*✅ لقطة شاشة احتياطية*\n\n> *GOKU BLACK BOT MD*` 
            }, { quoted: m })
        } catch {
            m.reply('*❌ خطأ:* تعذر التقاط صورة لهذا الموقع، تأكد من صحة الرابط.')
        }
    }
}

handler.help = ['ssweb <رابط>']
handler.tags = ['tools']
// إضافة "شاشة" و "لقطة" كأوامر عربية
handler.command = /^ss(web)?f?|شاشة|لقطة$/i

export default handler

// دالة جلب لقطة الشاشة عبر محرك خارجي
async function ssweb(url, device = 'desktop') {
    return new Promise((resolve, reject) => {
        const base = 'https://www.screenshotmachine.com'
        const param = {
            url: url,
            device: device,
            cacheLimit: 0
        }
        axios({
            url: base + '/capture.php',
            method: 'POST',
            data: new URLSearchParams(Object.entries(param)),
            headers: {
                'content-type': 'application/x-www-form-urlencoded; charset=UTF-8'
            }
        })
        .then((data) => {
            const cookies = data.headers['set-cookie']
            if (data.data.status == 'success') {
                axios.get(base + '/' + data.data.link, {
                    headers: { cookie: cookies.join('') },
                    responseType: 'arraybuffer'
                })
                .then(({data}) => {
                    resolve({ status: 200, result: data })
                })
            } else {
                reject({ status: 404, message: 'Link Error' })
            }
        })
        .catch(reject)
    })
}
