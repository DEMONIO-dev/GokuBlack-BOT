let handler = (m) => m
handler.before = async function (m, { conn, isAdmin, isBotAdmin }) {
  if (!m.isGroup) return !1
  let chat = global.db.data.chats[m.chat]
  let delet = m.key.participant
  let bang = m.key.id
  
  // نظام الحماية التلقائي (تأكد من تفعيله في إعدادات الجروب)
  if (chat.antivirustext && !isAdmin && isBotAdmin) {
    
    // إذا تجاوزت الرسالة 5000 حرف (غالباً ما تكون فيروسات تعليق)
    if (m.text.length > 5000) {
      
      await conn.reply(m.chat, `💀 *تم رصد محاولة تخريب!* 💀\n\nالفاني @${delet.split('@')[0]} حاول إرسال فيروس لتعطيل الجحيم.. سيتم محوه الآن.`, m, { mentions: [delet] })
      
      // مسح الرسالة التخريبية
      await conn.sendMessage(m.chat, { delete: { remoteJid: m.chat, fromMe: false, id: bang, participant: delet } })
      
      // طرد المخرب
      await conn.groupParticipantsUpdate(m.chat, [delet], 'remove')
      
      // إرسال كود التطهير لفك التعليق عن الأعضاء
      await conn.reply(m.chat, global.destraba)
      
      return !1
    }
  }
  return !0
}

export default handler
