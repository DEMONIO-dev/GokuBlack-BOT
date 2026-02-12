let handler = async (m, {conn, text, command}) => {
   let id = text ? text : m.chat
   
   // رسالة الوداع قبل الخروج
   await conn.reply(id, `*GOKU BLACK BOT MD ُغادر المجموعة...* \n\nلقد كان من الرائع التواجد معكم هنا، وداعاً! 👋`)
   
   try {
      // تنفيذ أمر المغادرة
      await conn.groupLeave(id)
      
      // إعادة ضبط بعض الإعدادات إذا لزم الأمر في قاعدة البيانات
      if (global.db.data.chats[id]) {
         global.db.data.chats[id].welcome = true // الحفاظ على إعداد الترحيب للمرات القادمة
      }
      
   } catch (e) {
      console.error(e)
      await m.reply(`*❌ حدث خطأ أثناء محاولة الخروج من المجموعة.*`)
   }
}

handler.help = ['leavegc']
handler.tags = ['owner']
// تعريب الأوامر لتناسب GOKU BLACK BOT MD
handler.command = /^(salir|leavegc|غادر|اخرج|خروج)$/i
handler.group = true
handler.owner = true // خاص بك فقط يا DEMONIO

export default handler
