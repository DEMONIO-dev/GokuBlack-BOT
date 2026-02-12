let handler = async (m, {conn, usedPrefix, command, args: [event], text}) => {
// التحقق من إدخال الحدث المطلوب محاكاته
if (!event) return await m.reply(`*⚠️ قائمة أحداث المحاكاة المتاحة:*

• ${usedPrefix + command} *ترحيب* @منشن
• ${usedPrefix + command} *وداع* @منشن
• ${usedPrefix + command} *ترقية* @منشن
• ${usedPrefix + command} *تنزيل* @منشن

> *استخدم هذه الأوامر لاختبار رسائل البوت.*`)

let mentions = text.replace(event, '').trimStart()
let who = mentions ? conn.parseMention(mentions) : []
let part = who.length ? who : [m.sender]
let act = false

m.reply(`*🔄 جاري محاكاة حدث (${event})...*`)

switch (event.toLowerCase()) {
case 'add':
case 'invite':
case 'welcome':
case 'bienvenida':
case 'ترحيب':
act = 'add'
break
case 'bye':
case 'kick':
case 'leave':
case 'remove':
case 'sacar':
case 'وداع':
act = 'remove'
break
case 'promote':
case 'daradmin':
case 'darpoder':
case 'ترقية':
act = 'promote'
break
case 'demote':
case 'quitaradmin':
case 'quitarpoder':
case 'تنزيل':
act = 'demote'
break
default:
throw '❌ خطأ: الحدث غير موجود. اختر من (ترحيب، وداع، ترقية، تنزيل)'
}

if (act)
return conn.participantsUpdate({
id: m.chat,
participants: part,
action: act
})
}

handler.help = ['simulate']
handler.tags = ['owner']
// إضافة "محاكاة" و "تجربة" كأوامر عربية
handler.command = /^simulate|simular|محاكاة|تجربة$/i
handler.group = true
handler.admin = false // جعلته للمشرفين أيضاً ليتمكنوا من اختبار الإعدادات

export default handler
