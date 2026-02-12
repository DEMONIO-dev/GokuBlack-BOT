let handler = async (m, {conn, text, usedPrefix, command}) => {
   // التحقق من إدخال اسم المجموعة
   if (!text) return m.reply(`*⚠️ يرجى إدخال اسم المجموعة المراد إنشاؤها.*\n\n*مثال:*\n${usedPrefix + command} GOKU BLACK GROUP`)

   try {
      m.reply(`*⚙️ جاري إنشاء المجموعة: [ ${text} ]...*`)
      
      // إنشاء المجموعة وإضافة المطور (أنت) إليها كأول عضو
      let group = await conn.groupCreate(text, [m.sender])
      
      // جلب رابط الدعوة الخاص بالمجموعة الجديدة
      let link = await conn.groupInviteCode(group.id)
      let url = 'https://chat.whatsapp.com/' + link
      
      let response = `*✅ تمت العملية بنجاح!*

*🏷️ الاسم:* ${text}
*🔗 الرابط:* ${url}

*بإمكانك الآن البدء في إضافة الأعضاء.*`

      await m.reply(response)
   } catch (e) {
      console.error(e)
      m.reply(`*❌ عذراً، حدث خطأ أثناء محاولة إنشاء المجموعة.*`)
   }
}

handler.help = ['newgroup']
handler.tags = ['owner']
// تعريب الأوامر
handler.command = /^(newgc|newgroup|انشاء_جروب|مجموعة_جديدة)$/i
handler.owner = true

export default handler
