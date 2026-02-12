import { unwatchFile, watchFile } from 'fs'
import chalk from 'chalk'
import { fileURLToPath } from 'url'
import fs from 'fs'
import cheerio from 'cheerio'
import fetch from 'node-fetch'
import axios from 'axios'
import moment from 'moment-timezone'
import { en as enDefault, es as esDefault } from './lib/multi-language/_default.js'
import { ar, en, es, id, pt } from './lib/idiomas/total-idiomas.js'

// • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • •
// [AR] > رقم المالك (DEMONIO)
global.owner = [
['213666885817', 'DEMONIO ✓', true], 
]

global.mods = []
global.prems = []

// تعطيل أو تفعيل إعادة الاتصال التلقائي للـ sub-bots
global.gataJadibts = true

// تغيير لـ false إذا كنت ستستخدم البوت من نفس الرقم
global.isBaileysFail = false
// • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • •

// • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • •
// ❰❰ RENDER ❱❱
global.obtenerQrWeb = 0 
global.keepAliveRender = 0 
// • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • •

// • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • •
// ❰❰ methodCode ❱❱
global.botNumberCode = '' 
global.confirmCode = '' 
// • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • •

// • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • •
// ❰❰ اللغة النشطة : Active Language ❱❱
global.lenguajeGB = ar  // تم التغيير للعربية
global.mid = ar         // تم التغيير للعربية
global.version_language = '1.0 (AR)'
// • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • •

// • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • •
// ❰❰ API KEYS ❱❱
global.baileys = '@whiskeysockets/baileys'
global.apis = 'https://api.delirius.store'

global.APIs = {
lolhuman: {url: 'https://api.lolhuman.xyz/api', key: 'GataDiosV3'},
stellar: {url: 'https://api.stellarwa.xyz', key: 'GataDios'},
skizo: {url: 'https://skizo.tech/api', key: 'GataDios'},
alyachan: {url: 'https://api.alyachan.dev/api', key: null},
exonity: {url: 'https://exonity.tech/api', key: 'GataDios'},
ryzendesu: {url: 'https://api.ryzendesu.vip/api', key: null},
neoxr: {url: 'https://api.neoxr.eu/api', key: 'GataDios'},
davidcyriltech: {url: 'https://api.davidcyriltech.my.id', key: null},
dorratz: {url: 'https://api.dorratz.com', key: null},
siputzx: {url: 'https://api.siputzx.my.id/api', key: null},
vreden: {url: 'https://api.vreden.web.id/api', key: null},
fgmods: {url: 'https://api.fgmods.xyz/api', key: 'elrebelde21'},
popcat: {url: 'https://api.popcat.xyz', key: null}
}
// • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • •

// • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • •
// ❰❰ المكتبات : Libraries ❱❱
global.cheerio = cheerio
global.fs = fs
global.fetch = fetch
global.axios = axios
global.moment = moment
// • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • •

// • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • •
// قائمة المسؤولين (تحديث الحقوق لـ DEMONIO)
global.official = [
['213666885817', '𝗗𝗘𝗠𝗢𝗡𝗜𝗢 💻', 1]
]

global.mail = '' 
global.desc = 'GOKU BLACK BOT MD' 
global.desc2 = 'GOKU BLACK BOT MD : DEMONIO' 
global.country = '🇩🇿' 
// • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • •

global.packname = '╭ 𝗚𝗢𝗞𝗨 𝗕𝗟𝗔𝗖𝗞 𝗕𝗢𝗧 𝗠𝗗 🔥\n┃\n┃ » 𝙳𝙴𝙼𝙾𝙽𝙸𝙾\n┃\n╰━━━━━━━━•' 
global.author = ' ╭ 𝗗𝗘𝗠𝗢𝗡𝗜𝗢 ✓\n ┃\n ┃ ⊹ Super Bot WhatsApp.\n ┃\n ╰━━━━━━━━•' 

// • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • •
global.vs = '1.7.0'
global.vsJB = '5.0 (Beta)'
global.gt = '𝗚𝗢𝗞𝗨 𝗕𝗟𝗔𝗖𝗞 𝗕𝗢𝗧 𝗠𝗗'
global.imagen = fs.readFileSync('./Menu2.jpg')

// • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • •
// رسائل النظام (المعربة بالفخامة المطلوبة)
global.rg = '🥊 ⟦ *الـنـتـيـجـة* ⟧ ➟ \n\n'
global.resultado = rg

global.ag = '⚠️ ⟦ *تـحـذيـر* ⟧ ➟ \n\n'
global.advertencia = ag

global.iig = '❕ ⟦ *مـعـلـومـات* ⟧ ➟ \n\n'
global.informacion = iig

global.fg = '❌ ⟦ *فـشـل* ⟧ ➟ \n\n'
global.fallo = fg

global.mg = '❗️ ⟦ *إساءة استخدام* ⟧ ➟ \n\n'
global.mal = mg

global.eeg = '📩 ⟦ *تـقـريـر* ⟧ ➟ \n\n'
global.envio = eeg

global.eg = '💚 ⟦ *نـجـاح* ⟧ ➟ \n\n'
global.exito = eg

// • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • •
global.wm = '𝗚𝗢𝗞𝗨 𝗕𝗟𝗔𝗖𝗞 𝗕𝗢𝗧 𝗠𝗗 : 𝗗𝗘𝗠𝗢𝗡𝗜𝗢'
global.igfg = '𝗚𝗢𝗞𝗨 𝗕𝗟𝗔𝗖𝗞 𝗕𝗢𝗧 𝗠𝗗'
global.nomorown = '213666885817'
global.pdoc = [
'application/vnd.openxmlformats-officedocument.presentationml.presentation',
'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
'application/vnd.ms-excel',
'application/msword',
'application/pdf',
'text/rtf'
]
// • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • •

// • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • •
// ❰ RPG ❱
global.flaaa = [
'https://flamingtext.com/net-fu/proxy_form.cgi?&imageoutput=true&script=water-logo&script=water-logo&fontsize=90&doScale=true&scaleWidth=800&scaleHeight=500&fontsize=100&fillTextColor=%23000&shadowGlowColor=%23000&backgroundColor=%23000&text=',
'https://flamingtext.com/net-fu/proxy_form.cgi?&imageoutput=true&script=crafts-logo&fontsize=90&doScale=true&scaleWidth=800&scaleHeight=500&text=',
'https://flamingtext.com/net-fu/proxy_form.cgi?&imageoutput=true&script=amped-logo&doScale=true&scaleWidth=800&scaleHeight=500&text=',
'https://www6.flamingtext.com/net-fu/proxy_form.cgi?&imageoutput=true&script=sketch-name&doScale=true&scaleWidth=800&scaleHeight=500&fontsize=100&fillTextType=1&fillTextPattern=Warning!&text=',
'https://www6.flamingtext.com/net-fu/proxy_form.cgi?&imageoutput=true&script=sketch-name&doScale=true&scaleWidth=800&scaleHeight=500&fontsize=100&fillTextType=1&fillTextPattern=Warning!&fillColor1Color=%23f2aa4c&fillColor2Color=%23f2aa4c&fillColor3Color=%23f2aa4c&fillColor4Color=%23f2aa4c&fillColor5Color=%23f2aa4c&fillColor6Color=%23f2aa4c&fillColor7Color=%23f2aa4c&fillColor8Color=%23f2aa4c&fillColor9Color=%23f2aa4c&fillColor10Color=%23f2aa4c&fillOutlineColor=%23f2aa4c&fillOutline2Color=%23f2aa4c&backgroundColor=%23101820&text='
]

global.cmenut = '❖––––––『'
global.cmenub = '┊✦ '
global.cmenuf = '╰━═┅═━––––––๑\n'
global.cmenua = '\n⌕ ❙❘❙❙❘❙❚❙❘❙❙❚❙❘❙❘❙❚❙❘❙❙❚❙❘❙❙❘❙❚❙❘ ⌕\n     '

global.dmenut = '*❖─┅──┅〈*'
global.dmenub = '*┊»*'
global.dmenub2 = '*┊*'
global.dmenuf = '*╰┅────────┅✦*'
global.htjava = '⫹⫺'

global.htki = '*⭑•̩̩͙⊱•••• ☪*'
global.htka = '*☪ ••••̩̩͙⊰•⭑*'

global.comienzo = '• • ◕◕════'
global.fin = ' • •'

global.botdate = `📅 التاريخ :  ${moment.tz('Africa/Algiers').format('DD/MM/YY')}`
global.bottime = `⏰ الـوقـت : ${moment.tz('Africa/Algiers').format('HH:mm:ss')}`
global.fgif = {
key: {
participant: '0@s.whatsapp.net'
},
message: {
videoMessage: {
title: wm,
h: 'Hmm',
seconds: '999999999',
gifPlayback: 'true',
caption: bottime,
jpegThumbnail: fs.readFileSync('./media/menus/Menu3.jpg')
}
}
}

global.multiplier = 85 

//Emojis RPG - Referencias
global.rpg = {
emoticon(string) {
string = string.toLowerCase()
let emot = {
level: '🧬 المستوى',
limit: '💎 الماس',
exp: '⚡ خبرة',
bank: '🏦 البنك',
diamond: '💎+ الماس بلس',
health: '❤️ الصحة',
kyubi: '🌀 ماجيك',
joincount: '🪙 توكن',
emerald: '💚 زمرد',
stamina: '✨ طاقة',
role: '💪 الرتبة',
premium: '🎟️ بريميوم',
pointxp: '📧 نقاط الخبرة',
gold: '👑 ذهب',
trash: '🗑 قمامة',
crystal: '🔮 كريستال',
intelligence: '🧠 ذكاء',
string: '🕸️ حبل',
keygold: '🔑 مفتاح ذهبي',
keyiron: '🗝️ مفتاح حديدي',
emas: '🪅 بينياتا',
fishingrod: '🎣 صنارة صيد',
gems: '🍀 جوهرة',
magicwand: '⚕️ عصا سحرية',
mana: '🪄 تعويذة',
agility: '🤸‍♂️ خفة',
darkcrystal: '♠️ كريستال مظلم',
iron: '⛓️ حديد',
rock: '🪨 صخر',
potion: '🥤 جرعة',
superior: '💼 متفوق',
robo: '🚔 سرقة',
upgrader: '🧰 تطوير',
wood: '🪵 خشب',
strength: '🦹‍ قوة',
arc: '🏹 قوس',
armor: '🥼 درع',
bow: '🏹 سوبر قوس',
pickaxe: '⛏️ معول',
sword: '⚔️ سيف',
common: '📦 صندوق عادي',
uncoommon: '🥡 صندوق نادر',
mythic: '🗳️ صندوق أسطوري',
legendary: '🎁 صندوق خرافي',
petFood: '🍖 طعام أليف',
pet: '🍱 حيوان أليف',
bibitanggur: '🍇 بذور عنب',
bibitapel: '🍎 بذور تفاح',
bibitjeruk: '🍊 بذور برتقال',
bibitmangga: '🥭 بذور مانجو',
bibitpisang: '🍌 بذور موز',
ayam: '🐓 دجاج',
babi: '🐖 خنزير',
Jabali: '🐗 خنزير بري',
bull: '🐃 ثور',
buaya: '🐊 تمساح',
cat: '🐈 قط',
centaur: '🐐 قنطور',
chicken: '🐓 دجاج',
cow: '🐄 بقرة',
dog: '🐕 كلب',
dragon: '🐉 تنين',
elephant: '🐘 فيل',
fox: '🦊 ثعلب',
giraffe: '🦒 زرافة',
griffin: '🦅 غريفين',
horse: '🐎 حصان',
kambing: '🐐 ماعز',
kerbau: '🐃 جاموس',
lion: '🦁 أسد',
money: '🐱 عملات',
monyet: '🐒 قرد',
panda: '🐼 باندا',
snake: '🐍 ثعبان',
phonix: '🕊️ فينيكس',
rhinoceros: '🦏 وحيد قرن',
wolf: '🐺 ذئب',
tiger: '🐅 نمر',
cumi: '🦑 حبار',
udang: '🦐 روبيان',
ikan: '🐟 سمك',
fideos: '🍝 معكرونة',
ramuan: '🧪 مكونات',
knife: '🔪 سكين'
}
let results = Object.keys(emot)
.map((v) => [v, new RegExp(v, 'gi')])
.filter((v) => v[1].test(string))
if (!results.length) return ''
else return emot[results[0][0]]
}
}

// ... بقية الرموز الرموز تم الحفاظ عليها كما هي ...

// الروابط والقنوات
global.ch = {
ch1: '120363203805910750@newsletter',
// ... تم الحفاظ على بقية مصفوفة القنوات ...
}

let file = fileURLToPath(import.meta.url)
watchFile(file, () => {
unwatchFile(file)
console.log(chalk.redBright("تم تحديث 'config.js' لـ GOKU BLACK BOT"))
import(`${file}?update=${Date.now()}`)
})

// روابط المنظمة والقنوات (تحديث رابط قناتك)
global.yt = 'https://youtube.com/@gatadios'
global.ig = 'https://www.instagram.com/gata_dios'
global.md = 'https://whatsapp.com/channel/0029VaNOnZp0VycL3vU67f1S' // رابط قناتك
global.fb = 'https://www.facebook.com/groups/872989990425789'
global.tk = 'https://www.tiktok.com/@gata_dios'
global.ths = 'https://www.threads.net/@gata_dios'
global.paypal = ''
global.asistencia = 'https://wa.me/213666885817'
global.all = 'https://www.atom.bio/GataBot'
global.canal1 = 'https://whatsapp.com/channel/0029VaNOnZp0VycL3vU67f1S' // رابط قناتك
global.canal2 = 'https://whatsapp.com/channel/0029VaNOnZp0VycL3vU67f1S'
global.canal3 = 'https://whatsapp.com/channel/0029VaNOnZp0VycL3vU67f1S'
global.canal4 = 'https://whatsapp.com/channel/0029VaNOnZp0VycL3vU67f1S'

global.soporteGB = 'https://whatsapp.com/channel/0029VaNOnZp0VycL3vU67f1S'
global.grupo1 = 'https://chat.whatsapp.com/JRG6rVJJV40IxlI1wjQ0E9'
global.grupo2 = 'https://chat.whatsapp.com/B5s3ohjEGofH5YDD05jAV5'
global.grupo_collab1 = 'https://chat.whatsapp.com/IO5k0UOF7hOJHE1eH3Fcxh'
global.grupo_collab2 = 'https://chat.whatsapp.com/GFsgXW2VD4I4FEOSlEg9wp'
global.grupo_collab3 = 'https://chat.whatsapp.com/H1TEBeMtFVv3RcayD1WfGU'
