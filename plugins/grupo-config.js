// كود تم تطويره لـ GOKU BLACK BOT MD بواسطة DEMONIO

let handler = async (m, {conn, args, usedPrefix, command, isOwner, text}) => {
let groupId = m.isGroup ? m.chat : null

if (!m.isGroup && !isOwner) return m.reply('🌑 *تنبيه:* هذا الأمر مخصص لإمبراطور الجحيم فقط في الخاص.')

let identifier, action, target
if (!m.isGroup && isOwner) {
if (args.length < 2)
throw `🌑 *لوحة تحكم إمبراطور الجحيم* 🌑\n\n*╭━[ داخل المجموعات ]━⬣*\n*┃➥ ${usedPrefix + command} فتح*\n*┃➥ ${usedPrefix + command} غلق*\n*╰━━━━━[ 🌑 ]━━━━━⬣*\n\n*╭━[ من الخاص (للمالك) ]━⬣*\n*┃➥ ${usedPrefix + command} id [الآيدي] - فتح*\n*┃➥ ${usedPrefix + command} رابط [الرابط] - غلق*\n*┃➥ ${usedPrefix + command} id [الآيدي] - ترقية +الرقم*\n*┃➥ ${usedPrefix + command} id [الآيدي] - قبول +الرقم*\n*╰━━━━━[ 🌑 ]━━━━━⬣*`

if (args[0].startsWith('id')) {
identifier = args[1]
action = args[2]?.replace('-', '').trim().toLowerCase()
target = args[3]?.replace('+', '') + '@s.whatsapp.net'
groupId = identifier
} else if (args[0].match(/chat\.whatsapp\.com/)) {
identifier = args[0]
action = args[1]?.replace('-', '').trim().toLowerCase()
target = args[2]?.replace('+', '') + '@s.whatsapp.net'
const inviteCode = identifier.match(/(?:https:\/\/)?(?:www\.)?(?:chat\.|wa\.)?whatsapp\.com\/(?:invite\/|joinchat\/)?([0-9A-Za-z]{22,24})/i)?.[1]
if (!inviteCode) throw '❌ الرابط غير صالحة.'
try {
const inviteInfo = await conn.groupGetInviteInfo(inviteCode)
groupId = inviteInfo.id
} catch (e) { throw '❌ فشل جلب معلومات الجروب.' }
} else { throw '🌑 استخدم "id" أو "رابط" كأول وسيط للأمر.' }
} else if (m.isGroup) {
action = args[0]?.toLowerCase()
target = (m.mentionedJid[0] || (m.quoted ? m.quoted.sender : null) || (args[1] ? args[1].replace(/@/g, '') + '@s.whatsapp.net' : null))
}

if (!groupId) return m.reply('🌑 يجب أن تكون في مجموعة أو تحدد الآيدي/الرابط.')
const botId = conn.user.jid
const groupMetadata = await conn.groupMetadata(groupId)
const isBotAdmin = groupMetadata.participants.some((p) => p.id === botId && (p.admin))
if (!isBotAdmin) return m.reply('❌ يجب أن يكون البوت مشرفاً (Admin) لتنفيذ أحكام الجحيم.')
if (!action) throw '🌑 حدد الإجراء (فتح، غلق، ترقية، طرد، قبول).'

switch (action) {
case 'فتح':
case 'abrir':
case 'open':
await conn.groupSettingUpdate(groupId, 'not_announcement')
m.reply('🔓 *تم فتح الجروب:* الآن يمكن للفانين التحدث.. بأمر غوكو بلاك.')
break

case 'غلق':
case 'cerrar':
case 'close':
await conn.groupSettingUpdate(groupId, 'announcement')
m.reply('🔒 *تم غلق الجروب:* ساد الصمت.. المشرفون فقط من يحق لهم الكلام.')
break

case 'ترقية':
case 'promote':
case 'daradmin':
if (!target) throw '🌑 حدد من تريد ترقيته لمرتبة قائد.'
await conn.groupParticipantsUpdate(groupId, [target], 'promote')
m.reply(`✅ تم رفع @${target.split('@')[0]} إلى مرتبة مشرف.`)
break

case 'تنزيل':
case 'demote':
case 'quitaradmin':
if (!target) throw '🌑 حدد القائد الذي سيتم تجريده من رتبته.'
await conn.groupParticipantsUpdate(groupId, [target], 'demote')
m.reply(`📉 تم تنزيل @${target.split('@')[0]} إلى رتبة عضو عادي.`)
break

case 'طرد':
case 'kick':
case 'eliminar':
if (!target) throw '🌑 من هو الشخص الذي سيتم نفيه من الجحيم؟'
await conn.groupParticipantsUpdate(groupId, [target], 'remove')
m.reply(`🗑️ تم محو @${target.split('@')[0]} من المجموعة.`)
break

case 'قبول':
case 'aprobar':
case 'approve':
if (!target) throw '🌑 حدد رقم الشخص للموافقة على دخوله.'
await conn.groupRequestParticipantsUpdate(groupId, [target], 'approve')
m.reply(`✅ تمت الموافقة على دخول @${target.split('@')[0]} لجيش الجحيم.`)
break

default:
m.reply('❌ إجراء غير معروف.')
}
}
handler.help = ['group open/close']
handler.tags = ['group']
handler.command = /^(group|grupo|جروب|مجموعة)$/i
handler.exp = 200

export default handler
