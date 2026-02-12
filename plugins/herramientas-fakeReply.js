const handler = async (m, {conn, text, usedPrefix, command}) => {
    // إذا لم يتم إدخال نص يوضح الطريقة
    if (!text) {
        return m.reply(`*⚠️ تنبيه:* يرجى استخدام الأمر بالطريقة الصحيحة:\n\n*${usedPrefix + command}* نص الرسالة المزيفة @منشن الشخص الرد الحقيقي\n\n*مثال:* \n*${usedPrefix + command}* أنا أحب هذا البوت @منشن من حقك تحبه!`, null, { mentions: [m.sender] })
    }

    const cm = copy(m)
    let who
    
    // تحديد الشخص المستهدف (الضحية)
    if (text.includes('@0')) {
        who = '0@s.whatsapp.net'
    } else if (m.isGroup) {
        who = cm.participant = m.mentionedJid[0]
    } else {
        who = m.chat
    }

    // إذا لم يتم ذكر شخص (منشن)
    if (!who) {
        return m.reply(`*⚠️ خطأ:* يجب عليك منشن الشخص الذي تريد تزييف رده.\n\n*مثال:* \n*${usedPrefix + command}* أهلاً  منور يا بطل`, null, { mentions: [m.sender] })
    }

    cm.key.fromMe = false
    cm.message[m.mtype] = copy(m.msg)
    
    const sp = '@' + who.split`@`[0]
    const [fake, ...real] = text.split(sp)

    // تنفيذ الرد المزيف
    conn.fakeReply(
        m.chat, 
        real.join(sp).trimStart(), 
        who, 
        fake.trimEnd(), 
        m.isGroup ? m.chat : false, 
        {
            contextInfo: {
                mentionedJid: conn.parseMention(real.join(sp).trim())
            }
        }
    )
}

handler.help = ['fake <النص1> @user <النص2>']
handler.tags = ['tools']
// إضافة "زيف" و "رد_مزيف" كأوامر عربية
handler.command = /^(fitnah|fakereply|fake|زيف|رد_مزيف)$/i

export default handler

// دالة نسخ الكائن (Deep Copy)
function copy(obj) {
    return JSON.parse(JSON.stringify(obj))
}
