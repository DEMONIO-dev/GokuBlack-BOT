let handler = async (m, {conn}) => {
try {
    // إبطال الرابط القديم وتوليد رابط جديد
    let res = await conn.groupRevokeInvite(m.chat)
    let link = 'https://chat.whatsapp.com/' + res

    // إرسال الرد مع الرابط الجديد
    await conn.reply(m.chat, `✅ *تم تغيير رابط المجموعة بنجاح:*\n\n🔗 *الرابط الجديد:*\n${link}`, m)

} catch (e) {
    console.log(e)
    await conn.reply(m.chat, `❌ *فشل إعادة تعيين الرابط:*\nتأكد أن البوت مشرف في المجموعة.`, m)
}
}

handler.help = ['revoke']
handler.tags = ['group']
// إضافة "رابط_جديد" و "تغيير_الرابط" كأوامر عربية
handler.command = ['nuevolink', 'nuevoenlace', 'revoke', 'resetlink', 'رابط_جديد', 'تغيير_الرابط', 'تجديد']
handler.group = true
handler.admin = true
handler.botAdmin = true

export default handler
