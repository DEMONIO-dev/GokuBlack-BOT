/*
* نظام ربط البوتات الفرعية - النسخة المعربة والمطورة
* المطور الأساسي للنظام: 𝐃𝐄𝐌𝐎𝐍𝐈𝐎 🌑
* اسم البوت: 𝐆𝐎𝐊𝐔 𝐁𝐋𝐀𝐂𝐊 𝐁𝐎𝐓 𝐌𝐃
*/

const {useMultiFileAuthState, DisconnectReason, makeCacheableSignalKeyStore, fetchLatestBaileysVersion} = await import('@whiskeysockets/baileys')
import qrcode from 'qrcode'
import NodeCache from 'node-cache'
import fs from 'fs'
import path from 'path'
import pino from 'pino'
import chalk from 'chalk'
import util from 'util'
import * as ws from 'ws'
import { getDevice } from '@whiskeysockets/baileys'
const {child, spawn, exec} = await import('child_process')
import { makeWASocket } from '../lib/simple.js'
import '../plugins/_content.js'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const gataJBOptions = {}
const retryMap = new Map()
const maxAttempts = 5

if (global.conns instanceof Array) console.log()
else global.conns = []

let handler = async (m, {conn, args, usedPrefix, command, isOwner, text}) => {
    // التحقق من تفعيل ميزة الجادي بوت من المطور
    if (!global.db.data.settings[conn.user.jid].jadibotmd) return m.reply(`🌑 *عذراً، هذه الميزة معطلة حالياً من قبل المطور 𝐃𝐄𝐌𝐎𝐍𝐈𝐎.*`)
    
    if (m.fromMe || conn.user.jid === m.sender) return
    
    let who = m.mentionedJid && m.mentionedJid[0] ? m.mentionedJid[0] : m.fromMe ? conn.user.jid : m.sender
    let id = `${text ? text.replace(/\D/g, '') : who.split`@`[0]}`
    let pathGataJadiBot = path.join('./GataJadiBot/', id)
    
    if (!fs.existsSync(pathGataJadiBot)) {
        fs.mkdirSync(pathGataJadiBot, {recursive: true})
    }
    
    gataJBOptions.pathGataJadiBot = pathGataJadiBot
    gataJBOptions.m = m
    gataJBOptions.conn = conn
    gataJBOptions.args = args
    gataJBOptions.usedPrefix = usedPrefix
    gataJBOptions.command = command
    gataJBOptions.fromCommand = true
    
    gataJadiBot(gataJBOptions, text)
}

handler.command = /^(jadibot|serbot|rentbot|ربط|بوت_فرعي)/i
export default handler

export async function gataJadiBot(options, text) {
    let {pathGataJadiBot, m, conn, args, usedPrefix, command} = options
    if (command === 'code' || command === 'كود') {
        command = 'jadibot'
        args.unshift('code')
    }

    const mcode = args[0] && /(--code|code|كود)/.test(args[0].trim()) ? true : args[1] && /(--code|code|كود)/.test(args[1].trim()) ? true : false
    let txtCode, codeBot, txtQR
    
    const pathCreds = path.join(pathGataJadiBot, 'creds.json')
    
    // التعامل مع التوكن (Base64)
    try {
        if (args[0] && args[0].length > 50) {
            fs.writeFileSync(pathCreds, JSON.stringify(JSON.parse(Buffer.from(args[0], 'base64').toString('utf-8')), null, '\t'))
        }
    } catch {
        conn.reply(m.chat, `*🌑 استخدم التوكن بشكل صحيح أو اطلب كوداً جديداً.*`, m)
        return
    }

    let {version} = await fetchLatestBaileysVersion()
    const {state, saveCreds} = await useMultiFileAuthState(pathGataJadiBot)

    const connectionOptions = {
        logger: pino({level: 'fatal'}),
        printQRInTerminal: false,
        auth: {creds: state.creds, keys: makeCacheableSignalKeyStore(state.keys, pino({level: 'silent'}))},
        browser: mcode ? ['Ubuntu', 'Chrome', '20.0.04'] : ['𝐆𝐎𝐊𝐔 𝐁𝐋𝐀𝐂𝐊 (Sub Bot)', 'Chrome', '2.0.0'],
        version,
        generateHighQualityLinkPreview: true
    }

    let sock = makeWASocket(connectionOptions)
    sock.isInit = false
    let reconnectAttempts = 0

    async function connectionUpdate(update) {
        const {connection, lastDisconnect, isNewLogin, qr} = update
        
        // إرسال رمز QR
        if (qr && !mcode) {
            txtQR = await conn.sendMessage(m.chat, {
                image: await qrcode.toBuffer(qr, {scale: 8}),
                caption: `🌑 *نظام ربط 𝐆𝐎𝐊𝐔 𝐁𝐋𝐀𝐂𝐊 (QR)* 🌑\n\n1. افتح واتساب على هاتفك.\n2. اضغط على الأجهزة المرتبطة.\n3. قم بمسح هذا الكود.\n\n> *ملاحظة:* هذا الكود تنتهي صلاحيته خلال 45 ثانية.`
            }, {quoted: m})
            return
        }

        // إرسال كود الربط (8 أرقام)
        if (qr && mcode) {
            let fixTe = text ? text.replace(/\D/g, '') : m.sender.split('@')[0]
            let secret = await sock.requestPairingCode(fixTe)
            secret = secret.match(/.{1,4}/g)?.join('-')
            
            txtCode = await conn.sendMessage(m.chat, {
                text: `🌑 *كود ربط 𝐆𝐎𝐊𝐔 𝐁𝐋𝐀𝐂𝐊* 🌑\n\nقم بنسخ الكود وضعه في إشعار "ربط جهاز جديد" الذي سيظهر لك الآن.\n\nكود الربط الخاص بك:\n*${secret}*`
            }, {quoted: m})
        }

        if (connection === 'open') {
            reconnectAttempts = 0
            console.log(chalk.bold.cyanBright(`\n[+] بوت فرعي متصل: ${sock.user.name || 'مستخدم'}`))
            sock.isInit = true
            global.conns.push(sock)

            await conn.sendMessage(m.chat, { text: `✅ *تم ربط بوت 𝐆𝐎𝐊𝐔 𝐁𝐋𝐀𝐂𝐊 بنجاح!* \n\nاستخدم أمر *${usedPrefix}menu* لرؤية الأوامر.` }, { quoted: m })
            
            // إرسال رسالة التوصيات الهامة (المعربة)
            await conn.sendMessage(m.chat, {
                text: `☄️ *توصيات هامة لمستخدمي البوت الفرعي:*
                
> ⚠️ *استخدم الآن أمر ${usedPrefix}codetoken للحصول على نسخة احتياطية لجلساتك.*
> لإيقاف البوت مؤقتاً: \`${usedPrefix}stop\`
> لحذف الجلسة نهائياً: \`${usedPrefix}borrarsesion\`

*سياسة الاستخدام:*
github.com/GataNina-Li/GataBot-MD/blob/master/terms.md`
            }, {quoted: m})
        }

        if (connection === 'close') {
            const reason = lastDisconnect?.error?.output?.statusCode || lastDisconnect?.error?.output?.payload?.statusCode
            console.log(chalk.yellow(`[-] تم قطع اتصال بوت فرعي. السبب: ${reason}`))
            
            if (reason === DisconnectReason.restartRequired) creloadHandler(true)
            if (reason === DisconnectReason.loggedOut) {
                fs.rmSync(pathGataJadiBot, {recursive: true, force: true})
            }
        }
    }

    // إعدادات المعالجة (Handlers)
    let handlerFile = await import('../handler.js')
    let creloadHandler = async function (restatConn) {
        // منطق إعادة تحميل البوت (مختصر للأداء)
        if (restatConn) {
            try { sock.ws.close() } catch {}
            sock.ev.removeAllListeners()
            sock = makeWASocket(connectionOptions)
        }
        sock.ev.on('messages.upsert', handlerFile.handler.bind(sock))
        sock.ev.on('connection.update', connectionUpdate.bind(sock))
        sock.ev.on('creds.update', saveCreds.bind(sock))
        return true
    }
    creloadHandler(false)
}

function sleep(ms) { return new Promise((resolve) => setTimeout(resolve, ms)) }
