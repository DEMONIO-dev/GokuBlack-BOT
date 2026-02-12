let handler = async (m, {conn, isAdmin}) => {
if (m.fromMe) throw 'Nggk'
if (isAdmin) throw '*تم رفعك بنجاح واعطائك ادمن بنجاح يسيدي*'
await conn.groupParticipantsUpdate(m.chat, [m.sender], 'promote')
}
handler.command = /^admin.|atad|autoadmin|ارفعني|ادمني$/i
handler.rowner = true
handler.botAdmin = true
export default handler
