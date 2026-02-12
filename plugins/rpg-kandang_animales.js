let handler = async (m, {conn, usedPrefix}) => {
const fkontak = {
key: {
participants: '0@s.whatsapp.net',
remoteJid: 'status@broadcast',
fromMe: false,
id: 'Halo'
},
message: {
contactMessage: {
vcard: `BEGIN:VCARD\nVERSION:3.0\nN:Sy;Bot;;;\nFN:y\nitem1.TEL;waid=${m.sender.split('@')[0]}:${m.sender.split('@')[0]}\nitem1.X-ABLabel:Ponsel\nEND:VCARD`
}
},
participant: '0@s.whatsapp.net'
}

let user = global.db.data.users[m.sender]
let { banteng, harimau, gajah, kambing, panda, buaya, kerbau, sapi, monyet, babihutan, babi, ayam } = user

let ndy = `
*${htki} 🐂 حظيرة الحيوانات 🐅 ${htka}*
    
 *${rpg.emoticon('bull')} الثور ⬅️ ${banteng}*
 *${rpg.emoticon('tiger')} النمر ⬅️ ${harimau}*
 *${rpg.emoticon('elephant')} الفيل ⬅️ ${gajah}*
 *${rpg.emoticon('kambing')} الماعز ⬅️ ${kambing}*
 *${rpg.emoticon('panda')} الباندا ⬅️ ${panda}*
 *${rpg.emoticon('buaya')} التمساح ⬅️ ${buaya}*
 *${rpg.emoticon('kerbau')} الجاموس ⬅️ ${kerbau}*
 *${rpg.emoticon('cow')} البقرة ⬅️ ${sapi}*
 *${rpg.emoticon('monyet')} القرد ⬅️ ${monyet}*
 *${rpg.emoticon('Jabali')} الخنزير البري ⬅️ ${babihutan}*
 *${rpg.emoticon('babi')} الخنزير ⬅️ ${babi}*
 *${rpg.emoticon('ayam')} الدجاج ⬅️ ${ayam}*

🔖 *حيوانات جاهزة للطبخ والاستهلاك*
*GOKU BLACK BOT MD*
${wm}`.trim()

await conn.reply(m.chat, ndy, fkontak)
}

handler.help = ['animales']
handler.tags = ['rpg']
handler.command = /^(kandang|animales|animals|الحظيرة|حظيرة)$/i
handler.register = true

export default handler

const more = String.fromCharCode(8206)
const readMore = more.repeat(4001)
