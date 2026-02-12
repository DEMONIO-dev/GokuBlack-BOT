import { toDataURL } from 'qrcode'

let handler = async (m, { text, conn, usedPrefix, command }) => {
    // التحقق من إدخال نص أو رابط
    if (!text) throw `*⚠️ تنبيه:* يرجى إدخال نص أو رابط لتحويله إلى رمز QR.\n\n*مثال:* \n*${usedPrefix + command}* https://github.com/DEMONIO`

    try {
        // إظهار رد فعل المعالجة
        await m.react(' Wait') // سيعوضها البوت برمز الانتظار لديك

        // توليد رمز QR بجودة عالية
        let qrCode = await toDataURL(text.slice(0, 2048), { scale: 8 })
        
        // إرسال الرمز كصورة
        await conn.sendFile(m.chat, qrCode, 'qrcode.png', `*✅ تم إنشاء رمز QR بنجاح*\n\n*📌 المحتوى:* ${text}\n\n> *GOKU BLACK BOT MD*`, m)
        
        await m.react('✅')

    } catch (e) {
        console.error(e)
        await m.react('❌')
        await m.reply('*❌ خطأ:* حدثت مشكلة أثناء إنشاء رمز QR.')
    }
}

handler.help = ['qr <نص/رابط>']
handler.tags = ['tools']
// إضافة "باركود" و "كيو_ار" كأوامر عربية
handler.command = /^qr(code)?|باركود|كيو_ار$/i
handler.money = 20

export default handler
