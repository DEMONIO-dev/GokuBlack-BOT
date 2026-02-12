import { readFileSync, unlinkSync } from 'fs'
import { join } from 'path'
import { exec } from 'child_process'

let handler = async (m, {conn, args, __dirname, usedPrefix, command}) => {
try {
let q = m.quoted ? m.quoted : m
let mime = (m.quoted ? m.quoted : m.msg).mimetype || ''
let set

// إعداد الفلاتر بناءً على الأمر المستخدم
if (/bass/.test(command)) set = '-af equalizer=f=94:width_type=o:width=2:g=30'
if (/blown/.test(command)) set = '-af acrusher=.1:1:64:0:log'
if (/deep|عميق/.test(command)) set = '-af atempo=4/4,asetrate=44500*2/3'
if (/earrape/.test(command)) set = '-af volume=12'
if (/fast|سريع/.test(command)) set = '-filter:a "atempo=1.63,asetrate=44100"'
if (/fat/.test(command)) set = '-filter:a "atempo=1.6,asetrate=22100"'
if (/nightcore/.test(command)) set = '-filter:a atempo=1.06,asetrate=44100*1.25'
if (/reverse|معكوس/.test(command)) set = '-filter_complex "areverse"'
if (/robot|روبوت/.test(command)) set = "-filter_complex \"afftfilt=real='hypot(re,im)*sin(0)':imag='hypot(re,im)*cos(0)':win_size=512:overlap=0.75\""
if (/slow|بطيء/.test(command)) set = '-filter:a "atempo=0.7,asetrate=44100"'
if (/smooth/.test(command)) set = '-filter:v "minterpolate=\'mi_mode=mci:mc_mode=aobmc:vsbmc=1:fps=120\'"'
if (/tupai|squirrel|chipmunk|سنجاب/.test(command)) set = '-filter:a "atempo=0.5,asetrate=65100"'

if (/audio/.test(mime)) {
let ran = getRandom('.mp3')
let filename = join(__dirname, '../tmp/' + ran)
let media = await q.download(true)

// رسالة انتظار بسيطة
await m.reply('⌛ *جاري معالجة الصوت، انتظر قليلاً...*')

exec(`ffmpeg -i ${media} ${set} ${filename}`, async (err, stderr, stdout) => {
await unlinkSync(media)
if (err) throw '❌ *حدث خطأ أثناء معالجة الصوت!*'
let buff = await readFileSync(filename)
conn.sendFile(m.chat, buff, ran, null, m, true, {
type: 'audioMessage',
ptt: true
})
})
} else throw `*⚠️ قم بالرد على المقطع الصوتي الذي تريد تعديله باستخدام الأمر:*\n*${usedPrefix + command}*`
} catch (e) {
throw e
}
}

handler.help = ['bass', 'deep', 'robot', 'slow', 'fast', 'reverse', 'tupai'].map((v) => v + ' [vn]')
handler.tags = ['audio']
// إضافة الأوامر باللغة العربية هنا
handler.command = /^(bass|blown|deep|عميق|earrape|fas?t|سريع|nightcore|reverse|معكوس|robot|روبوت|slow|بطيء|smooth|tupai|squirrel|chipmunk|سنجاب)$/i

export default handler

const getRandom = (ext) => {
return `${Math.floor(Math.random() * 10000)}${ext}`
}
