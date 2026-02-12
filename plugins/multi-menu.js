import { xpRange } from '../lib/levelling.js'
import PhoneNumber from 'awesome-phonenumber'
import { promises } from 'fs'
import { join } from 'path'
import fetch from 'node-fetch'

let handler = async (m, {conn, usedPrefix, command, args, usedPrefix: _p, __dirname, isOwner, text, isAdmin, isROwner}) => {
try {
let {exp, limit, level, role} = global.db.data.users[m.sender]
let {min, xp, max} = xpRange(level, global.multiplier)

let d = new Date(new Date() + 3600000)
let locale = 'es'
let weton = ['Pahing', 'Pon', 'Wage', 'Kliwon', 'Legi'][Math.floor(d / 84600000) % 5]
let week = d.toLocaleDateString(locale, {weekday: 'long'})
let date = d.toLocaleDateString(locale, {day: 'numeric', month: 'long', year: 'numeric'})
let time = d.toLocaleTimeString(locale, {hour: 'numeric', minute: 'numeric', second: 'numeric'})
let _uptime = process.uptime() * 1000
let uptime = clockString(_uptime)
let totalreg = Object.keys(global.db.data.users).length
let rtotalreg = Object.values(global.db.data.users).filter((user) => user.registered == true).length
let username = conn.getName(m.sender)
let user = global.db.data.users[m.sender]
let pp = gataVidMenu

// القائمة المختصرة للثيمات +18
const temaX = [['pornololi', 'nsfwloli'], ['pornopies', 'nsfwfoot'], ['pornoass', 'nsfwass'], ['pornobdsm', 'nsfwbdsm'], ['pornocum', 'nsfwcum'], ['pornoero', 'nsfwero'], ['pornodominar', 'nsfwfemdom'], ['pornoglass', 'nsfwglass'], ['pornohentai', 'nsfwhentai'], ['pornorgia', 'nsfworgy'], ['pornotetas', 'nsfwboobs'], ['pornobooty', 'nsfwbooty'], ['pornoecchi', 'nsfwecchi'], ['pornofurro', 'nsfwfurry'], ['pornotrapito', 'nsfwtrap'], ['pornolesbiana', 'nsfwlesbian'], ['pornobragas', 'nsfwpanties'], ['pornopene', 'nsfwpenis'], ['porno', 'porn'], ['pornorandom', 'pornrandom'], ['pornopechos', 'nsfwbreasts'], ['pornoyaoi', 'nsfwyaoi'], ['pornoyaoi2', 'nsfwyaoi2'], ['pornoyuri', 'nsfwyuri'], ['pornoyuri2', 'nsfwyuri2'], ['pornodarling', 'nsfwdarling'], ['pornodragonmaid', 'nsfwdragonmaid'], ['pornokonosuba', 'nsfwkonosuba'], ['pornopokemon', 'nsfwpokemon'], ['pornottoloveru', 'nsfwtoloveru'], ['pornouzaki', 'nsfwuzaki'], ['pornopack', 'nsfwpack'], ['pornopackchica', 'nsfwpackgirl'], ['pornopackchico', 'nsfwpackmen'], ['pornohentai3', 'nsfwhentai3'], ['pornoass2', 'nsfwass2'], ['pornosticker', 'nsfwsticker'], ['pornochica', 'nsfwsgirl'], ['pornoass3', 'nsfwass3'], ['pornotetas2', 'nsfwboobs2'], ['pornotetas3', 'nsfwboobs3'], ['pornopussy', 'nsfwpussy'], ['pornopaizuri', 'nsfwpaizuri'], ['pornoneko', 'nsfwneko'], ['pornopies2', 'nsfwfoot2'], ['pornoyuri3', 'nsfwyuri3'], ['pornomuslo', 'nsfwhthigh'], ['pornochica2', 'nsfwsgirl2'], ['pornoanal', 'nsfwanal'], ['pornomamada', 'nsfwblowjob'], ['pornogonewild', 'nsfwgonewild'], ['pornofurro2', 'nsfwfurry2'], ['pornotentacle', 'nsfwtentacle'], ['porno4k', 'porn4k'], ['pornokanna', 'nsfwkanna'], ['pornoanal2', 'nsfwanal2'], ['pornoalimento', 'nsfwfood'], ['pornoholo', 'nsfwholo'], ['pornoanal3', 'nsfwanal3'], ['pornomamada2', 'nsfwblowjob2'], ['pornocum2', 'nsfwcum2'], ['pornofuck', 'nsfwfuck'], ['pornoneko2', 'nsfwneko2'], ['pornopussy2', 'nsfwpussy2'], ['pornosolo', 'nsfwsolo'], ['pornorgia2', 'nsfworgy2'], ['pornorgia3', 'nsfworgy3'], ['pornoyaoi3', 'nsfwyaoi3'], ['pornocosplay', 'nsfwcosplay'], ['pornodbz', 'nsfwdbz'], ['pornogenshin', 'nsfwgenshin'], ['pornokimetsu', 'nsfwkimetsu'], ['pornohentai2', 'nsfwhentai2'], ['pornonintendo', 'nsfwnintendo'], ['pornohololive', 'nsfwhololive'], ['pornoheroacademy', 'nsfwheroacademy'], ['pornorezero', 'nsfwrezero'], ['pornotatsumaki', 'nsfwtatsumaki'], ['pornonaruto', 'nsfwnaruto'], ['pornokitagawa', 'nsfwkitagawa'], ['pornovid', 'nsfwvid'], ['pornovid2', 'nsfwvid2'], ['pornovidlesbi', 'nsfwvidlesbi'], ['pornovidgay', 'nsfwvidgay'], ['pornovidbisexual', 'nsfwvidbisexual'], ['pornovidrandom', 'nsfwvidrandom']]

let mentionedJid = [m.sender]
let header = `╭┄〔 *GOKU BLACK BOT MD* 〕┄⊱
┊დ *${week}, ${date}*
┊დ مستخدمين: ${totalreg}
┊
┊დ الدور: ${role}
┊დ المستوى: ${level}
┊დ بريميوم: ${user.premiumTime > 0 ? '✅' : '❌'}
╰┄┄┄┄〔 *𓃠 ${vs}* 〕┄┄┄┄⊱`

if (command == 'audioefectomenu') {
let menuA = `🎧 ${lenguajeGB['smsConfi2']()} *${username}*\n\n${header}\n\n⠇ قائمة المؤثرات 🧰\n∘ _${usedPrefix}bass_\n∘ _${usedPrefix}blown_\n∘ _${usedPrefix}deep_\n∘ _${usedPrefix}earrape_\n∘ _${usedPrefix}fast_\n∘ _${usedPrefix}fat_\n∘ _${usedPrefix}nightcore_\n∘ _${usedPrefix}reverse_\n∘ _${usedPrefix}robot_\n∘ _${usedPrefix}slow_\n∘ _${usedPrefix}smooth_\n∘ _${usedPrefix}tupai_`.trim()
await conn.sendFile(m.chat, gataImg, 'lp.jpg', menuA, fkontak)
}

if (command == 'buscarmenu') {
let menuA = `🎈 ${lenguajeGB['smsConfi2']()} *${username}*\n\n${header}\n\n⠇ قائمة البحث 🔍\n∘ _${usedPrefix}animeinfo_\n∘ _${usedPrefix}mangainfo_\n∘ _${usedPrefix}ia | chatgpt_\n∘ _${usedPrefix}google_\n∘ _${usedPrefix}letra_\n∘ _${usedPrefix}ytsearch_\n∘ _${usedPrefix}wiki_`.trim()
await conn.sendFile(m.chat, gataImg, 'lp.jpg', menuA, fkontak)
}

if (command == 'descargasmenu') {
let menuA = `🪄 ${lenguajeGB['smsConfi2']()} *${username}*\n\n${header}\n\n⠇ قائمة التحميلات 🚀\n∘ _${usedPrefix}imagen_\n∘ _${usedPrefix}pinterest_\n∘ _${usedPrefix}play | play2_\n∘ _${usedPrefix}ytmp3 | ytmp4_\n∘ _${usedPrefix}facebook_\n∘ _${usedPrefix}instagram_\n∘ _${usedPrefix}twitter_\n∘ _${usedPrefix}spotify_`.trim()
await conn.sendFile(m.chat, gataImg, 'lp.jpg', menuA, fkontak)
}

if (command == 'juegosmenu') {
let menuA = `🎠 ${lenguajeGB['smsConfi2']()} *${username}*\n\n${header}\n\n⠇ قائمة الألعاب 🎡\n∘ _${usedPrefix}mates_\n∘ _${usedPrefix}ppt_\n∘ _${usedPrefix}tictactoe_\n∘ _${usedPrefix}topgays_\n∘ _${usedPrefix}love_\n∘ _${usedPrefix}doxear_\n∘ _${usedPrefix}apostar_`.trim()
await conn.sendFile(m.chat, gataImg, 'lp.jpg', menuA, fkontak)
}

if (command == 'grupomenu' || command == 'menugrupo') {
let menuA = `🔰 ${lenguajeGB['smsConfi2']()} *${username}*\n\n${header}\n\n⠇ قائمة المجموعة 🌐\n∘ _${usedPrefix}add_\n∘ _${usedPrefix}kick_\n∘ _${usedPrefix}grupo open/close_\n∘ _${usedPrefix}promote/demote_\n∘ _${usedPrefix}admins_\n∘ _${usedPrefix}tagall_\n∘ _${usedPrefix}hidetag_`.trim()
await conn.sendFile(m.chat, gataImg, 'lp.jpg', menuA, fkontak)
}

// ... يمكنك إضافة باقي الشروط (ownermenu, rpgmenu, etc.) هنا بنفس النمط

} catch (e) {
console.log(e)
}}

handler.help = ['infomenu']
handler.tags = ['group', 'owner']
handler.command = ['audioefectomenu', 'buscarmenu', 'hornymenu', 'listaporno', 'listhorny', 'convertidormenu', 'descargasmenu', 'juegosmenu', 'grupomenu', 'herramientasmenu', 'infomenu', 'makermenu', 'menulogos2', 'ownermenu', 'randommenu', 'rpgmenu', 'stickermenu', 'menu18', 'menugrupo']
handler.exp = 50
export default handler

function clockString(ms) {
let h = isNaN(ms) ? '--' : Math.floor(ms / 3600000)
let m = isNaN(ms) ? '--' : Math.floor(ms / 60000) % 60
let s = isNaN(ms) ? '--' : Math.floor(ms / 1000) % 60
return [h, m, s].map((v) => v.toString().padStart(2, 0)).join(':')
}
