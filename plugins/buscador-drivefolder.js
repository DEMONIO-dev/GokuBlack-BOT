/* Script Hecha por Edder ミ⁠●⁠﹏⁠☉⁠ミ  */
import fetch from 'node-fetch'

let handler = async (m, {conn, args, usedPrefix, command}) => {
if (!args[0]) throw `*⚠️ يرجى إدخال رابط مجلد Google Drive.*\n\n*مثال:*\n${usedPrefix + command} https://drive.google.com/drive/folders/...`

let url = args[0]
if (!(url && url.match(/drive\.google/i))) throw `*❌ الرابط الذي أدخلته غير صالح. تأكد من أنه رابط مجلد Google Drive.*`

url = url.replace('/mobile', '')

try {
await m.reply('⌛ *جاري فحص المجلد واستخراج الروابط...*')
let re1 = (await getData(url)).join('\n\n')

if (!re1) throw 'error'

let texto = `🥊 *GOKU BLACK - DRIVE DL* 🥊\n\n*✅ تم العثور على الملفات التالية:*\n\n${re1}\n\n🚀 *بواسطة: DEMONIO*`
m.reply(texto)

} catch {
throw '*❌ حدث خطأ غير متوقع. تأكد من أن المجلد "عام" (Public) ويمكن لأي شخص لديه الرابط عرضه.*'
}
}

async function getData(folderUrl) {
let res = await fetch(folderUrl)
let text = await res.text()
let archivos = text.match(/https:\/\/drive.google.com\/file\/d\/([^\s\\]+)usp\b/g)
let folders = text.match(/https:\/\/drive.google.com\/drive\/folders\/([^\s"|\\|&|?|%]+)/g)
let regex = /(?<=\\x22\\x5d,\\x22)(.*?)(?=\\x22)/g
let nombres = text.match(regex)

folders = eliminarDuplicados(folders)
archivos = eliminarDuplicados(archivos)

if (folders) folders.shift()
let con = (folders || []).concat(archivos || [])
let resultado = []
let index = 0

while (nombres && nombres.length > 0 && index < con.length) {
let elemento = nombres.shift()
if (elemento && con[index]) {
resultado.push(`• *الاسم:* ${elemento}\n• *الرابط:* ${con[index]}`)
}
index++
}
return resultado
}

function eliminarDuplicados(lista) {
if (!lista) return []
return Array.from(new Set(lista))
}

handler.help = ['drivefolder'].map((v) => v + ' <url>')
handler.tags = ['downloader']
handler.command = /^(drivefolder|درايف)$/i

export default handler
