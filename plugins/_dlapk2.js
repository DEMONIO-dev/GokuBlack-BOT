let handler = async (m, {conn, args, usedPrefix, command, isOwner}) => {
if (!args[0]) throw `*⚠️ يرجى إدخال اسم التطبيق الذي تريد تحميله.*\n\n*مثال:*\n${usedPrefix + command} WhatsApp`

// رسالة انتظار بسيطة قبل التحميل
await m.reply('⌛ *جاري البحث عن التطبيق وتحضير الرابط...*')

let res = await fetch(`https://api.dorratz.com/v2/apk-dl?text=${args[0]}`)
let result = await res.json()

if (!result.dllink) throw '❌ *عذراً، لم يتم العثور على التطبيق. تأكد من كتابة الاسم بشكل صحيح.*'

let {name, size, lastUpdate, icon} = result
let URL = result.dllink
let packe = result.package

let texto = `🥊 *GOKU BLACK APK-DL* 🥊
   
   *📛 الاسم* : ⇢ ${name}
   *⚖️ الحجم* : ⇢ ${size}
   *📦 الحزمة* : ⇢ ${packe}
   *🗓️ التحديث* : ⇢ ${lastUpdate}
    
✨ *يتم الآن إرسال الملف، انتظر قليلاً...*
🚀 *بواسطة: DEMONIO*`

// إرسال صورة التطبيق ومعلوماته
await conn.sendFile(m.chat, icon, name + '.jpg', texto, m)

// إرسال ملف APK
await conn.sendMessage(
m.chat,
{
document: {url: URL},
mimetype: 'application/vnd.android.package-archive',
fileName: name + '.apk',
caption: `✅ تم التحميل بواسطة GOKU BLACK BOT MD`
},
{quoted: m}
)
}

handler.command = ['apk2', 'apkdl2', 'modapk2']
handler.group = true
export default handler
