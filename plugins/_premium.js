let handler = (m) => m
export async function before(m) {
let user = global.db.data.users[m.sender]

// تجاهل رسائل الإذاعة (Broadcast)
if (m.chat.endsWith('broadcast')) return

// التحقق مما إذا كان المستخدم مميزاً وانتهى وقته
if (user.premiumTime != 0 && user.premium) {
if (new Date() * 1 >= user.premiumTime) {
    
let text = `🥊 *انتهى وقتك يا بطل!* 🥊\n\n*@${m.sender.split`@`[0]}*، اشتراك الـ بريميوم الخاص بك في بوت *GOKU BLACK* قد انتهى الآن.\n\n✨ يمكنك التواصل مع المطور *DEMONIO* للتجديد أو للمزيد من المعلومات.`

await m.reply(text, false, {mentions: [m.sender]})

// إعادة تعيين بيانات المستخدم إلى مستخدم عادي
user.premiumTime = 0
user.premium = false
}
}
}
