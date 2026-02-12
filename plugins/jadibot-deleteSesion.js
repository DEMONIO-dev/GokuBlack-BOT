/*
* هذا الكود مخصص لحذف بيانات البوتات الفرعية نهائياً.
* تطوير وإعداد: 𝐆𝐎𝐊𝐔 𝐁𝐋𝐀𝐂𝐊 𝐁𝐎𝐓 𝐌𝐃
*/

import { existsSync, promises as fs } from 'fs'
import path from 'path'

let handler = async (m, {conn, usedPrefix, command}) => {
  let parentw = conn
  let who = m.mentionedJid && m.mentionedJid[0] ? m.mentionedJid[0] : m.fromMe ? conn.user.jid : m.sender
  let uniqid = `${who.split`@`[0]}`
  let userS = `${conn.getName(who)}`

  // التأكد أن الأمر يُنفذ من البوت الأساسي فقط
  if (global.conn.user.jid !== conn.user.jid) {
    return conn.sendMessage(
      m.chat,
      {
        text: `🌑 *عذراً، يجب عليك تنفيذ هذا الأمر في خاص البوت الأساسي فقط:*` +
        `\n\n*https://api.whatsapp.com/send/?phone=${global.conn.user.jid.split`@`[0]}&text=${usedPrefix + command}*`
      },
      {quoted: m}
    )
  } else {
    try {
      let sessionPath = './GataJadiBot/' + uniqid
      
      // التحقق من وجود المجلد قبل الحذف
      if (existsSync(sessionPath)) {
        // حذف مجلد الجلسة بالكامل
        await fs.rm(sessionPath, { recursive: true, force: true })
        
        await conn.sendMessage(m.chat, { text: `🌑 *وداعاً! تم حذف بيانات بوتك الفرعي بنجاح.*` }, { quoted: m })
        await conn.sendMessage(m.chat, { text: `🥊 *تم إغلاق الجلسة ومسح كافة الملفات المرتبطة برقمك.*` }, { quoted: m })
      } else {
        await conn.sendMessage(m.chat, { text: `🌑 *عذراً، لا توجد جلسة نشطة مرتبطة برقمك لتنفيذ هذا الأمر.*` }, { quoted: m })
      }
      
    } catch (err) {
      console.error('خطأ أثناء حذف الجلسة:', err)
      await conn.reply(m.chat, `❌ *حدث خطأ أثناء محاولة حذف الجلسة.*`, m)
    }
  }
}

handler.help = ['deletebot']
handler.tags = ['jadibot']
// أوامر التشغيل: حذف_بوت، اغلاق_الجلسة، حذف_جلسة، delsession
handler.command = /^(deletesess?ion|eliminarsesion|borrarsesion|delsess?ion|cerrarsesion|حذف_بوت|اغلاق_الجلسة|حذف_جلسة)$/i
handler.private = true // للأمان، يعمل في الخاص فقط

export default handler
