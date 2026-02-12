let handler = async (m, {isOwner, isAdmin, conn, text, participants, args, command}) => {
    // التحقق من صلاحيات المشرف أو المالك
    if (!(isAdmin || isOwner)) {
        return m.reply('⚠️ *تنبيه:* هذا الأمر مخصص للقادة فقط.')
    }

    // --- أمر المنشن الشامل (Tag All) ---
    if (command == 'tagall' || command == 'invocar' || command == 'todos' || command == 'منشن' || command == 'الجميع') {
        let pesan = args.join` `
        let oi = `*الرسالة:* ${pesan ? pesan : 'لا توجد رسالة'}`
        let teks = `╭━〔 *استدعاء عام* 〕━⬣\n\n┃ ${oi}\n\n`
        
        for (let mem of participants) {
            teks += `┃⊹ @${mem.id.split('@')[0]}\n`
        }
        
        teks += `┃\n┃ *GOKU BLACK BOT MD*\n╰━━━━━[ *𓃠* ]━━━━━⬣`
        
        conn.sendMessage(m.chat, { text: teks, mentions: participants.map((a) => a.id) }, { quoted: m })
    }

    // --- أمر عداد الرسائل (Contador) ---
    if (command == 'contador' || command == 'العداد' || command == 'نشاط') {
        let memberData = participants.map((mem) => {
            let userId = mem.id
            let userData = global.db.data.users[userId] || {}
            // جلب عدد الرسائل من قاعدة البيانات (تأكد أن نظام العد مفعل في بوتك)
            let msgCount = userData.mensaje && userData.mensaje[m.chat] ? userData.mensaje[m.chat] : 0
            return { id: userId, messages: msgCount }
        })

        // ترتيب الأعضاء حسب الأكثر تفاعلاً
        memberData.sort((a, b) => b.messages - a.messages)
        
        let activeCount = memberData.filter((mem) => mem.messages > 0).length
        let inactiveCount = memberData.filter((mem) => mem.messages === 0).length

        let teks = `╭━〔 *إحصائيات المجموعة* 〕━⬣\n\n`
        teks += `┃ 📢 المجموعة: ${await conn.getName(m.chat)}\n`
        teks += `┃ 👥 الإجمالي: ${participants.length}\n`
        teks += `┃ ✅ المتفاعلين: ${activeCount}\n`
        teks += `┃ 💤 الأصنام: ${inactiveCount}\n\n`
        teks += `┃ *قائمة الخمسة الأوائل:* \n`

        // عرض أول 5 أعضاء فقط لتجنب طول الرسالة
        for (let i = 0; i < Math.min(5, memberData.length); i++) {
            let mem = memberData[i]
            teks += `┃ ${i + 1}. @${mem.id.split('@')[0]} - رسائل: [${mem.messages}]\n`
        }

        teks += `┃\n┃ *GOKU BLACK BOT MD*\n╰━━━━━[ *𓃠* ]━━━━━⬣`
        
        conn.sendMessage(m.chat, { text: teks, mentions: memberData.map((a) => a.id) }, { quoted: m })
    }
}

handler.help = ['tagall', 'contador']
handler.tags = ['group']
// إضافة "منشن"، "الجميع"، "العداد"، "نشاط" كأوامر عربية
handler.command = /^(tagall|invocar|invocacion|todos|منشن|الجميع|contador|العداد|نشاط)$/i
handler.admin = true
handler.group = true
handler.botAdmin = true

export default handler
