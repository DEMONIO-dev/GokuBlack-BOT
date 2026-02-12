process.env['NODE_TLS_REJECT_UNAUTHORIZED'] = '1'
import './config.js'
import './plugins/_content.js'
import { createRequire } from 'module'
import path, { join } from 'path'
import { fileURLToPath, pathToFileURL } from 'url'
import { platform } from 'process'
import * as ws from 'ws'
import fs, { watchFile, unwatchFile, writeFileSync, readdirSync, statSync, unlinkSync, existsSync, readFileSync, copyFileSync, watch, rmSync, mkdirSync, rename } from 'fs'
import * as fsPromises from 'fs/promises'
import { readdir, stat, unlink } from 'fs/promises'
import yargs from 'yargs'
import { spawn } from 'child_process'
import lodash from 'lodash'
import chalk from 'chalk'
import syntaxerror from 'syntax-error'
import { format } from 'util'
import pino from 'pino'
import { Boom } from '@hapi/boom'
import os from 'os'
import { makeWASocket, protoType, serialize } from './lib/simple.js'
import { JSONFile, Low } from 'lowdb'
import PQueue from 'p-queue'
import Datastore from '@seald-io/nedb'
import store from './lib/store.js'
import readline from 'readline'
import NodeCache from 'node-cache'
import pkg from 'google-libphonenumber'

const { PhoneNumberUtil } = pkg
const phoneUtil = PhoneNumberUtil.getInstance()

const {
    makeInMemoryStore,
    DisconnectReason,
    useMultiFileAuthState,
    fetchLatestBaileysVersion,
    makeCacheableSignalKeyStore,
    jidNormalizedUser
} = await import('@whiskeysockets/baileys')

const { chain } = lodash
const PORT = process.env.PORT || process.env.SERVER_PORT || 3000

// --- إعدادات GOKU BLACK BOT MD ---
protoType()
serialize()

global.__filename = function filename(pathURL = import.meta.url, rmPrefix = platform !== 'win32') {
    return rmPrefix ? (/file:\/\/\//.test(pathURL) ? fileURLToPath(pathURL) : pathURL) : pathToFileURL(pathURL).toString()
}
global.__dirname = function dirname(pathURL) {
    return path.dirname(global.__filename(pathURL, true))
}
global.__require = function require(dir = import.meta.url) {
    return createRequire(dir)
}

global.timestamp = { start: new Date() }
const __dirname = global.__dirname(import.meta.url)
global.opts = new Object(yargs(process.argv.slice(2)).exitProcess(false).parse())

// --- إعداد قاعدة البيانات NeDB ---
const dbPath = path.join(__dirname, 'database')
if (!fs.existsSync(dbPath)) fs.mkdirSync(dbPath)

const collections = {
    users: new Datastore({ filename: path.join(dbPath, 'users.db'), autoload: true }),
    chats: new Datastore({ filename: path.join(dbPath, 'chats.db'), autoload: true }),
    settings: new Datastore({ filename: path.join(dbPath, 'settings.db'), autoload: true }),
    msgs: new Datastore({ filename: path.join(dbPath, 'msgs.db'), autoload: true }),
    sticker: new Datastore({ filename: path.join(dbPath, 'sticker.db'), autoload: true }),
    stats: new Datastore({ filename: path.join(dbPath, 'stats.db'), autoload: true })
}

Object.values(collections).forEach((db) => db.setAutocompactionInterval(300000))

global.db = { data: { users: {}, chats: {}, settings: {}, msgs: {}, sticker: {}, stats: {} } }

// وظائف تنظيف البيانات (Sanitize) لضمان التوافق مع NeDB
function sanitizeId(id) { return id.replace(/\./g, '_') }
function unsanitizeId(id) { return id.replace(/_/g, '.') }
function sanitizeObject(obj) {
    const sanitized = {}
    for (const [key, value] of Object.entries(obj)) {
        const sanitizedKey = key.replace(/\./g, '_')
        sanitized[sanitizedKey] = typeof value === 'object' && value !== null ? sanitizeObject(value) : value
    }
    return sanitized
}
function unsanitizeObject(obj) {
    const unsanitized = {}
    for (const [key, value] of Object.entries(obj)) {
        const unsanitizedKey = key.replace(/_/g, '.')
        unsanitized[unsanitizedKey] = typeof value === 'object' && value !== null ? unsanitizeObject(value) : value
    }
    return unsanitized
}

global.db.loadDatabase = async function () {
    const loadPromises = Object.keys(collections).map(async (category) => {
        const docs = await new Promise((resolve) => collections[category].find({}, (err, docs) => resolve(docs || [])))
        for (const doc of docs) {
            const originalId = unsanitizeId(doc._id)
            global.db.data[category][originalId] = unsanitizeObject(doc.data)
        }
    })
    await Promise.all(loadPromises)
}

global.db.save = async function () {
    const savePromises = []
    for (const category of Object.keys(global.db.data)) {
        for (const [id, data] of Object.entries(global.db.data[category])) {
            savePromises.push(new Promise((resolve) => {
                collections[category].update({ _id: sanitizeId(id) }, { $set: { data: sanitizeObject(data) } }, { upsert: true }, resolve)
            }))
        }
    }
    await Promise.all(savePromises)
}

global.db.loadDatabase().then(() => console.log(chalk.greenBright('✅ قاعدة بيانات GOKU BLACK جاهزة'))).catch(console.error)

// --- إعداد الجلسة والاتصال ---
global.authFile = 'GokuSession'
const { state, saveCreds } = await useMultiFileAuthState(global.authFile)
const { version } = await fetchLatestBaileysVersion()

const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
const question = (texto) => new Promise((resolver) => rl.question(texto, resolver))

// خيارات الربط (Pairing Code)
let phoneNumber = global.botNumberCode // ضعه في config.js برمز الدولة (مثال: 96650xxx)
const usePairingCode = !!phoneNumber || process.argv.includes('code')

const connectionOptions = {
    version,
    printQRInTerminal: !usePairingCode,
    logger: pino({ level: 'silent' }),
    auth: {
        creds: state.creds,
        keys: makeCacheableSignalKeyStore(state.keys, pino({ level: 'silent' })),
    },
    browser: usePairingCode ? ['Chrome (Linux)', '', ''] : ['Goku Black Bot MD', 'Safari', '2.0'],
}

global.conn = makeWASocket(connectionOptions)

// منطق طلب كود الربط (8 أرقام)
if (usePairingCode && !conn.authState.creds.registered) {
    if (!phoneNumber) {
        phoneNumber = await question(chalk.bold.cyanBright('\n🥊 يرجى إدخال رقم هاتف البوت مع رمز الدولة (مثال: 96650xxxx):\n> '))
    }
    phoneNumber = phoneNumber.replace(/[^0-9]/g, '')
    setTimeout(async () => {
        let code = await conn.requestPairingCode(phoneNumber)
        code = code?.match(/.{1,4}/g)?.join('-') || code
        console.log(chalk.bold.white(chalk.bgCyan(' كود الربط الخاص بك: ')), chalk.bold.yellow(code))
    }, 3000)
}

conn.ev.on('creds.update', saveCreds)

// --- إدارة الملحقات (Plugins) ---
const pluginFolder = join(__dirname, 'plugins')
const pluginFilter = (filename) => /\.js$/.test(filename)
global.plugins = {}

async function filesInit() {
    for (let filename of readdirSync(pluginFolder).filter(pluginFilter)) {
        try {
            let prefix = join(pluginFolder, filename)
            let module = await import(pathToFileURL(prefix).href)
            global.plugins[filename] = module.default || module
        } catch (e) {
            console.error(`❌ فشل تحميل: ${filename}`, e)
        }
    }
}
filesInit().then(() => console.log(chalk.cyanBright('✅ تم تحميل أوامر GOKU BLACK'))).catch(console.error)

global.reload = async (_ev, filename) => {
    if (pluginFilter(filename)) {
        const dir = global.__filename(join(pluginFolder, filename), true)
        const err = syntaxerror(readFileSync(dir), filename, { sourceType: 'module', allowAwaitOutsideFunction: true })
        if (err) console.error(`⚠️ خطأ برمي في '${filename}':\n${format(err)}`)
        else {
            try {
                const module = await import(`${pathToFileURL(dir).href}?update=${Date.now()}`)
                global.plugins[filename] = module.default || module
                console.log(chalk.greenBright(`🚀 تم تحديث: '${filename}'`))
            } catch (e) { console.error(`❌ خطأ في تحميل '${filename}':`, e) }
        }
    }
}
watch(pluginFolder, global.reload)

// --- وظائف الصيانة ---
function clearTmp() {
    const tmpDir = join(__dirname, 'tmp')
    if (existsSync(tmpDir)) readdirSync(tmpDir).forEach(f => unlinkSync(join(tmpDir, f)))
}

async function purgeSession() {
    const sessionDir = `./${global.authFile}`
    if (!existsSync(sessionDir)) return
    const files = await readdir(sessionDir)
    const now = Date.now()
    for (const file of files) {
        if (file.startsWith('pre-key-')) {
            const stats = await stat(join(sessionDir, file))
            if (now - stats.mtimeMs > 86400000) await unlink(join(sessionDir, file)).catch(() => {})
        }
    }
}

// تنظيف دوري كل 10 دقائق
setInterval(async () => {
    await clearTmp()
    await purgeSession()
    console.log(chalk.gray('♻️ تم إجراء الصيانة الدورية'));
}, 1000 * 60 * 10)

// إغلاق سليم
async function gracefulShutdown() {
    await global.db.save()
    console.log(chalk.yellow('\n💾 تم حفظ البيانات.. إغلاق البوت.'));
    process.exit(0)
}
process.on('SIGINT', gracefulShutdown)
process.on('SIGTERM', gracefulShutdown)

console.log(chalk.bold.magenta('\n--- GOKU BLACK BOT MD انطلق الآن ---\n'))
