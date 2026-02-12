/*
* هذا الكود مخصص لاستخراج جلسة البوت الفرعي مشفرة.
* تطوير وإعداد: 𝐆𝐎𝐊𝐔 𝐁𝐋𝐀𝐂𝐊 𝐁𝐎𝐓 𝐌𝐃
*/

import fs from 'fs'

let handler = async (m, {conn, usedPrefix, command}) => {
  // تحديد هوية المستخدم (صاحب الجلسة)
  let who = m.mentionedJid && m.mentionedJid[0] ? m.mentionedJid[0] : m.fromMe ? conn.user.jid : m.sender
  let uniqid = `${who.split`@`[0]}`
  let sessionPath = './GataJadiBot/' + uniqid + '/creds.json'

  try {
    // التأكد من وجود ملف الجلسة
    if (fs.existsSync(sessionPath)) {
      let sessionBuffer = fs.readFileSync(sessionPath)
      let sessionBase64 = Buffer.from(sessionBuffer, 'utf-8').toString('base64')
      
      let text = `🌑 *توكن الجلسة الخاص بك جاهز* 🌑\n\n`
      text += `> استخدم هذا الكود لإعادة ربط بوتك الفرعي بسرعة.\n\n`
      text += `\`${usedPrefix}serbot ${sessionBase64}\``

      await conn.sendMessage(m.chat, { text: text }, { quoted: m })
    } else {
      throw 'ملف الجلسة غير موجود'
    }
  } catch (e) {
    // رسالة الخطأ إذا لم يكن المستخدم بوت فرعي نشط
    await conn.reply(
      m.chat,
      `*🌑 عذراً، أنت لست بوتاً فرعياً (Sub-Bot) نشطاً.*\n\n` +
      `> ✨ لكي تصبح بوتاً فرعياً، استخدم الأمر:\n` +
      `\`${usedPrefix}serbot\`\n\n` +
      `> ⚠️ *هل تواجه مشكلة؟*\n` +
      `إذا كانت لديك جلسة سابقة لا تعمل، قم بحذفها من الأجهزة المرتبطة أولاً، ثم استخدم الأمر:\n` +
      `\`${usedPrefix}eliminarjb\``,
      m
    )
  }
}

handler.help = ['codetoken']
handler.tags = ['jadibot']
// أوامر التشغيل: توكن، كود_التوكن، codetoken
handler.command = /^(codetoken|توكن|كود_التوكن)$/i
handler.private = true // يعمل في الخاص فقط للأمان

export default handler
