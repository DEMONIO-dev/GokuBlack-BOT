
import fetch from 'node-fetch'
import moment from 'moment-timezone'
import axios from 'axios'
import fs from 'fs'
const {generateWAMessageFromContent, prepareWAMessageMedia, proto} = await import(global.baileys)
import '../config.js'

export async function before(m, {conn, text}) {
global.key = ''
let who = m.mentionedJid && m.mentionedJid[0] ? m.mentionedJid[0] : m.fromMe ? this.user.jid : m.sender
let pp = await this.profilePictureUrl(who, 'image').catch((_) => 'https://cdn.dorratz.com/files/1738785861212.jpg')

// إعداد الرسائل المزيفة (Fake) باسم البوت الجديد
global.fkontak = {
key: {participants: '0@s.whatsapp.net', remoteJid: 'status@broadcast', fromMe: false, id: 'GOKU_BLACK'},
message: {
contactMessage: {
vcard: `BEGIN:VCARD\nVERSION:3.0\nN:Sy;Bot;;;\nFN:y\nitem1.TEL;waid=${m.sender.split('@')[0]}:${m.sender.split('@')[0]}\nitem1.X-ABLabel:Ponsel\nEND:VCARD`
}
},
participant: '0@s.whatsapp.net'
}

global.fakeChannel = {
contextInfo: {
mentionedJid: await this.parseMention(text),
forwardingScore: 1,
isForwarded: true,
forwardedNewsletterMessageInfo: {newsletterJid: channelRD.id, serverMessageId: 100, newsletterName: channelRD.name},
externalAdReply: {
title: '𝗚𝗢𝗞𝗨 𝗕𝗟𝗔𝗖𝗞 𝗕𝗢𝗧 𝗠𝗗',
body: '🥊 المطور: DEMONIO 🥊',
mediaType: 1,
renderLargerThumbnail: true,
previewType: 'PHOTO',
thumbnailUrl: gataImg,
thumbnail: imagen1,
sourceUrl: md
}
}
}

const estilo = {
key: {fromMe: false, participant: '0@s.whatsapp.net', ...(m.chat ? {remoteJid: 'status@broadcast'} : {})},
message: {
orderMessage: {
itemCount: -999999,
status: 1,
surface: 1,
message: 'GOKU BLACK BOT MD',
orderTitle: 'DEMONIO',
thumbnail: gataMenu,
sellerJid: '0@s.whatsapp.net'
}
}
}

// تعريب رسائل الانتظار (Loading) لتبدو احترافية
global.wait = '⌛ *`جاري التحميل...`*\n*✪✦✦⊹⊹⊹⊹⊹⊹⊹⊹✪* `20%`'
global.waitt = '⏳ *`بدء المعالجة...`*\n*✪✦✦✦✦⊹⊹⊹⊹⊹⊹✪* `40%`'
global.waittt = '⌛ *`تجهيز البيانات...`*\n*✪✦✦✦✦✦✦⊹⊹⊹⊹✪* `60%`'
global.waitttt = '⏳ *`قربنا ننتهي...`*\n*✪✦✦✦✦✦✦✦✦⊹⊹✪* `80%`'
global.waittttt = '⌛ *`اكتملت العملية!`*\n*✪✦✦✦✦✦✦✦✦✦✦✪* `100%`'

// إعداد القنوات
global.canalIdGB = [
'120363421293775166@newsletter',
]
global.canalNombreGB = ['INFINITY-WA 💫', 'GOKU BLACK UPDATE 🥊', 'DEMONIO TECH 🤩', 'NEW PROJECT ✨']
global.channelRD = await getRandomChannel()

// صور البوت (تأكد من وجود الصور في مسار media/menus/)
global.imagen1 = fs.readFileSync('./media/menus/Menu3.jpg')
global.img = 'https://cdn.dorratz.com/files/1738785861212.jpg'
global.gataMenu = [img, img, img][Math.floor(Math.random() * 3)]

// دالة تعديل رسائل الانتظار تلقائياً
global.mensajesEditados = async function (conn, m) {
const mensajes = [waitt, waittt, waitttt, waittttt]
let key = await conn.sendMessage(m.chat, {text: wait, quoted: m})
for (let i = 0; i < mensajes.length; i++) {
await new Promise((resolve) => setTimeout(resolve, 1000))
await conn.sendMessage(m.chat, {text: mensajes[i], edit: key})
}
}

function pickRandom(list) {
return list[Math.floor(Math.random() * list.length)]
}

async function getRandomChannel() {
let randomIndex = Math.floor(Math.random() * canalIdGB.length)
let id = canalIdGB[randomIndex]
let nombre = canalNombreGB[randomIndex]
return {id, nombre}
}
}
