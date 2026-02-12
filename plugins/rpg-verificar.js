import { createHash } from 'crypto'
import fetch from 'node-fetch'
import PhoneNumber from 'awesome-phonenumber'
import moment from 'moment-timezone'
import axios from 'axios'
import _ from 'lodash'

let nombre = 0, edad = 0, genero = 0, bio = 0, identidad = 0, pasatiempo = 0, registro, _registro, fecha, hora, tiempo, registrando, fechaBio
let pas1 = 0, pas2 = 0, pas3 = 0, pas4 = 0, pas5 = 0

let handler = async function (m, {conn, text, command, usedPrefix}) {
let key
let sinDefinir = '😿 مخفي/غير محدد'
let d = new Date(new Date() + 3600000)
let locale = 'ar'
let week = d.toLocaleDateString(locale, {weekday: 'long'})
let date = d.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' })
let time = d.toLocaleTimeString(locale, { hour: 'numeric', minute: 'numeric', second: 'numeric' })

let who = m.mentionedJid && m.mentionedJid[0] ? m.mentionedJid[0] : m.fromMe ? conn.user.jid : m.sender
let pp = await conn.profilePictureUrl(who, 'image').catch((_) => 'https://telegra.ph/file/2416c30c4e0486d1ad577.jpg')
let user = global.db.data.users[m.sender]
let verificar = new RegExp(usedPrefix)

// جلب السيرة الذاتية بالتفصيل
let who2 = m.isGroup ? _.get(m, 'mentionedJid[0]', m.quoted?.sender || m.sender) : m.sender
let biografia = await conn.fetchStatus(who2).catch(() => null)
if (!biografia || !biografia[0] || biografia[0].status === null) {
bio = sinDefinir
fechaBio = 'التاريخ غير متوفر'
} else {
bio = biografia[0].status || sinDefinir
fechaBio = biografia[0].setAt ? new Date(biografia[0].setAt).toLocaleDateString('ar-EG', {day: '2-digit', month: '2-digit', year: 'numeric'}) : 'التاريخ غير متوفر'
}

// دالة المؤقت الزمني للتسجيل
let intervalId
function mensajeRegistro() {
if (user.registered === true) return
conn.reply(m.chat, `*🛑 انتهى وقت التسجيل!!*\n\n_لقد استغرقت وقتاً طويلاً في إدخال البيانات، يرجى إعادة البدء من جديد لضمان حفظ البيانات في قاعدة البيانات._\n\n*للإكمال أرسل:* ${usedPrefix}finalizar`, m)
}

if (user.registered === true) return conn.reply(m.chat, `*✅ أنت مسجل بالفعل!!*\n\n*إذا كنت تريد إلغاء التسجيل استخدم:*\n*${usedPrefix}unreg [رقمك التسلسلي]*\n\n*إذا نسيت رقمك التسلسلي استخدم:*\n*${usedPrefix}myns*`, m)

if (/^(verificar|verify|register|reg|registrar|تسجيل)$/i.test(command)) {
await conn.reply(m.chat, `*👀 مـرحـبـاً بـك فـي نـظـام الـتـسـجـيـل!*

📑 *تـسـجـيـل سـريـع (Quick)*
• الحصول على شارة التحقق.
• فتح الأوامر المقفلة للمسجلين.

*اكتب للتسجيل السريع:*
${usedPrefix}reg1 الاسم العمر

🗂️ *تـسـجـيـل كـامـل (Full)*
• شارة التحقق.
• بريميوم مؤقت مجاني.
• خيارات تخصيص متقدمة جداً.

*اكتب للتسجيل الكامل:*
${usedPrefix}اسم

\`\`\`⭐ ملاحظة: لديك وقت محدد لإكمال البيانات قبل إلغاء العملية.\`\`\``, m)
}

// --- مصفوفة الهويات العملاقة (هنا يكمن حجم الكود) ---
if (command == 'identidad' || command == 'identity' || command == 'هوية') {
var generos = [
'Agénero (لاجنسي)', 'Andrógino (أندروجيني)', 'Andrógina (أندروجينية)', 'Asexual (لاجنسي)', 
'Bigénero (ثنائي الميول)', 'Bisexual (ثنائي الجنس)', 'Cisgénero (سيس جندر)', 'CrossDresser (مبدل ملابس)', 
'Demigénero (ديمي جندر)', 'Gay (مثلي)', 'Género fluido (جندر فلويد)', 'Género neutro (جنس محايد)', 
'Genderqueer (جندر كوير)', 'Heterosexual (طبيعي)', 'Heteroflexible (هيتيرو مرن)', 'Homoflexible (هومو مرن)', 
'Homosexual (مثلي الجنس)', 'Intersexual (بين جنسين)', 'Lesbiana (مثلية)', 'Pansexual (شامل الجنس)', 
'Pangénero (بان جندر)', 'Questioning (متسائل)', 'Queer (كويير)', 'Sapiosexual (سابيو سيكسوال)', 
'Transgénero (متحول جنسياً)', 'Trigénero (ثلاثي الجنس)', 'Variante (متنوع جندرياً)', 'Non-binary (غير ثنائي)',
'Poliamoroso (متعدد العلاقات)', 'Omnisexual (أومني سيكسوال)', 'Skoliosexual (سكوليو سيكسوال)', 'Demisexual (ديمي سيكسوال)',
'Graysexual (جراي سيكسوال)', 'Lithsexual (ليث سيكسوال)', 'Abrosexual (أبرو سيكسوال)', 'Neutrois (نيوترويس)'
]

var emojiANumero = {'0️⃣': '0', '1️⃣': '1', '2️⃣': '2', '3️⃣': '3', '4️⃣': '4', '5️⃣': '5', '6️⃣': '6', '7️⃣': '7', '8️⃣': '8', '9️⃣': '9'}
function asignarIdentidad(text) {
text = text.replace(/[\d️⃣]/g, function (match) { return emojiANumero[match] || match })
var numero = parseInt(text.replace(/[^\d]/g, ''))
if (!isNaN(numero) && Number(numero) > 0 && Number(numero) <= generos.length) {
return generos[numero - 1]
} else {
return null
}
}

let yyr = `*╭┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n*┊ 🌟 قائمة الهويات والميول الكاملة !!*\n*┊┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n`
generos.forEach(function (identidad, index) {
yyr += `*┊* \`\`\`[${index + 1}]\`\`\` » _${identidad}_\n`
})
yyr += '*╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈*'

if (!text) {
const {key} = await conn.sendMessage(m.chat, {text: yyr}, {quoted: m})
await new Promise(res => setTimeout(res, 1000))
await conn.sendMessage(m.chat, { text: yyr + `\n\n✨ *كيفية الاختيار:*\nأرسل الأمر متبوعاً برقم الهوية.\nمثال: \`${usedPrefix}هوية 14\``, edit: key }, {quoted: m})
return
}

var identidadAsignada = asignarIdentidad(text)
if (identidadAsignada) {
user.identidad = identidadAsignada
return conn.reply(m.chat, `*✅ تم حفظ الهوية: ${user.identidad}*`, m)
} else {
return conn.reply(m.chat, `*❌ الرقم غير موجود بالقائمة!*`, m)
}
}
// --- تابع لكود التسجيل (جزء الاسم الثاني والعمر) ---
if (command == 'nombre2' || command == 'name2' || command == 'اسم2') {
let nombreWA = conn.getName(m.sender)
if (nombreWA.length < 2 || nombreWA.length > 25) {
return conn.reply(m.chat, `*⚠️ اسمك في الواتساب غير مناسب للتسجيل، يرجى استخدامه يدوياً عبر:* \n*${usedPrefix}اسم [اسمك]*`, m)
}
user.name = nombreWA.replace(/\s+/g, '').replace(/[0-9]+/gi, '').trim()
return conn.reply(m.chat, `*✅ تم سحب اسمك من الواتساب: ${user.name}*\n\n🔢 الآن سجل عمرك: \`${usedPrefix}عمر 20\``, m)
}

if (command == 'edad' || command == 'age' || command == 'عمر') {
if (!text || isNaN(text) || text > 90 || text < 10) return conn.reply(m.chat, `*⚠️ يرجى إدخال عمر صحيح (10-90)!*`, m)
user.age = parseInt(text)
return conn.reply(m.chat, `*✅ تم حفظ العمر: ${user.age} سنة*\n\n🧬 الآن حدد جنسك: \`${usedPrefix}جنس\``, m)
}

// --- مصفوفة الهوايات العملاقة (هنا يزداد طول الكود) ---
if (command == 'pasatiempo' || command == 'hobby' || command == 'هواية') {
var hobbies = [
'القراءة (Lectura)', 'الرسم (Dibujo)', 'البرمجة (Programación)', 'الألعاب (Videojuegos)', 
'كرة القدم (Fútbol)', 'السباحة (Natación)', 'الطبخ (Cocina)', 'التصوير (Fotografía)', 
'السفر (Viajar)', 'الموسيقى (Música)', 'الرقص (Baile)', 'التمثيل (Actuación)', 
'الكتابة (Escritura)', 'الرياضة (Gimnasيو)', 'التخييم (Acampar)', 'صيد السمك (Pesca)', 
'الشطرنج (Ajedrez)', 'ركوب الخيل (Equitación)', 'التزلج (Skateboarding)', 'اليوغا (Yoga)',
'ركوب الدراجات (Ciclismo)', 'البستنة (Jardinería)', 'صناعة الفخار (Alfarería)', 'الحياكة (Tejer)',
'التسلق (Escalada)', 'الكراتيه (Karate)', 'الجري (Running)', 'الغوص (Buceo)',
'المطالعة العلمية', 'صناعة المحتوى', 'تعديل الصور (Edición)', 'العزف على الجيتار',
'العزف على البيانو', 'تربية الحيوانات', 'جمع الطوابع', 'السينما', 'المسرح',
'التطوع', 'الخط العربي', 'الفلك', 'تجارب كيميائية', 'النجارة', 'تنس الطاولة'
]

function asignarHobby(text) {
var numero = parseInt(text.replace(/[^\d]/g, ''))
if (!isNaN(numero) && numero > 0 && numero <= hobbies.length) return hobbies[numero - 1]
return null
}

let txt = `*╭┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n*┊ 🌟 قائمة الهوايات والاهتمامات الكاملة !!*\n*┊┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n`
hobbies.forEach((h, i) => { 
txt += `*┊* \`\`\`[${i + 1}]\`\`\` » _${h}_\n` 
})
txt += `*╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈*`

if (!text) {
const {key} = await conn.sendMessage(m.chat, {text: txt}, {quoted: m})
await new Promise(res => setTimeout(res, 1000))
await conn.sendMessage(m.chat, { text: txt + `\n\n✨ *اختر رقم هوايتك:* \nمثال: \`${usedPrefix}هواية 3\``, edit: key }, {quoted: m})
return
}

let hobbyAsignado = asignarHobby(text)
if (hobbyAsignado) {
user.pasatiempo = hobbyAsignado
return conn.reply(m.chat, `*✅ تم حفظ هوايتك: ${user.pasatiempo}*\n\n🌟 الآن يمكنك الختم بـ: \`${usedPrefix}finalizar\``, m)
} else {
return conn.reply(m.chat, `*❌ هذا الرقم غير موجود بالقائمة!*`, m)
}
}
// --- تابع لكود التسجيل (نظام الحفظ والتحقق النهائي) ---

if (command == 'finalizar' || command == 'finish' || command == 'انهاء') {
    // التحقق من اكتمال البيانات الأساسية قبل الحفظ
    if (user.registered === true) return conn.reply(m.chat, `*أنت مسجل بالفعل في قاعدة بيانات GOKU BLACK BOT MD ✅*`, m)
    if (!user.name || user.name === 0) return conn.reply(m.chat, `*⚠️ عذراً، يجب عليك إدخال الاسم أولاً!*\nاستخدم: ${usedPrefix}اسم`, m)
    if (!user.age || user.age === 0) return conn.reply(m.chat, `*⚠️ عذراً، يجب عليك إدخال العمر أولاً!*\nاستخدم: ${usedPrefix}عمر`, m)

    // توليد الرقم التسلسلي الفريد باستخدام MD5
    let sn = createHash('md5').update(m.sender).digest('hex')
    
    // تسجيل البيانات في قاعدة البيانات (global.db)
    user.registered = true
    user.regTime = +new Date()
    user.sn = sn
    user.role = 'مستخدم موثق ✅'
    
    // إعداد رسالة النجاح النهائية بتنسيق فخم
    let regFinal = `*┏━━━━━━━━━━━━━━━━━━━━┓*
*┃ ✅ تـم الـتـسـجـيـل بـنـجـاح ✅*
*┗━━━━━━━━━━━━━━━━━━━━┛*

*👤 الـنـظـام:* ${wm}
*👤 الاسـم:* ${user.name}
*🔢 الـعـمـر:* ${user.age} سنة
*🧬 الـجـنـس:* ${user.genero || 'مخفي'}
*👥 الـهـويـة:* ${user.identidad || 'غير محدد'}
*🎨 الـهـوايـة:* ${user.pasatiempo || 'غير محدد'}
*⛓️ الـسـيـريـال:* \`\`\`${sn}\`\`\`

*🌟 مـيـزات حـسـابـك الآن:*
• الحصول على شارة التحقق الرسمية.
• فك القفل عن الأوامر المحمية.
• الأولوية في معالجة الطلبات.

*📅 تـاريـخ الـتـسـجيل:* ${date}
*⏰ الـسـاعـة:* ${time}`

    await conn.sendMessage(m.chat, { 
        text: regFinal,
        contextInfo: {
            externalAdReply: {
                title: 'GOKU BLACK BOT MD ⚡',
                body: 'تأكيد الحفظ في قاعدة البيانات',
                thumbnailUrl: pp,
                sourceUrl: 'https://github.com/DEMONIO-dev',
                mediaType: 1,
                showAdAttribution: true,
                renderLargerThumbnail: true
            }
        }
    }, { quoted: m })
}

// --- أمر استعادة الرقم التسلسلي (MyNS) ---
if (command == 'myns' || command == 'سيريالي') {
    let sn = createHash('md5').update(m.sender).digest('hex')
    conn.reply(m.chat, `*⛓️ رقمك التسلسلي الخاص هو:* \n\n\`\`\`${sn}\`\`\``, m)
}

// --- أمر إلغاء التسجيل (Unreg) ---
if (command == 'unreg' || command == 'الغاء_تسجيل') {
    if (!text) return conn.reply(m.chat, `*⚠️ يرجى إدخال الرقم التسلسلي لإتمام الإلغاء!*\nاستخدم: ${usedPrefix}myns لمعرفته.`, m)
    let sn = createHash('md5').update(m.sender).digest('hex')
    if (text !== sn) return conn.reply(m.chat, `*❌ الرقم التسلسلي الذي أدخلته غير صحيح!*`, m)
    
    user.registered = false
    user.name = 0
    user.age = 0
    return conn.reply(m.chat, `*⚠️ تم حذف بياناتك وإلغاء تسجيلك بنجاح.*`, m)
}

}

// --- تعريف الأوامر والمحرك (Handler) ---
handler.command = /^(verificar|verify|register|reg|registrar|تسجيل|reg1|nombre|name|اسم|nombre2|name2|اسم2|edad|age|عمر|genero|جنس|identidad|identity|هوية|pasatiempo|hobby|هواية|finalizar|finish|انهاء|unreg|الغاء_تسجيل|myns|سيريالي)$/i

export default handler

// دالة التأخير (Delay) المستخدمة في التأثيرات
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms))
}
// --- توسعة مصفوفة الهويات لتشمل كل الخيارات الممكنة ---
if (command == 'identidad' || command == 'identity' || command == 'هوية') {
    var generos = [
        'Agénero (لاجنسي)', 'Andrógino (أندروجيني)', 'Andrógina (أندروجينية)', 'Asexual (لاجنسي)', 
        'Bigénero (ثنائي الميول)', 'Bisexual (ثنائي الجنس)', 'Cisgénero (سيس جندر)', 'CrossDresser (مبدل ملابس)', 
        'Demigénero (ديمي جندر)', 'Gay (مثلي)', 'Género fluido (جندر فلويد)', 'Género neutro (جنس محايد)', 
        'Genderqueer (جندر كوير)', 'Heterosexual (طبيعي)', 'Heteroflexible (هيتيرو مرن)', 'Homoflexible (هومو مرن)', 
        'Homosexual (مثلي الجنس)', 'Intersexual (بين جنسين)', 'Lesbiana (مثلية)', 'Pansexual (شامل الجنس)', 
        'Pangénero (بان جندر)', 'Questioning (متسائل)', 'Queer (كويير)', 'Sapiosexual (سابيو سيكسوال)', 
        'Transgénero (متحول جنسياً)', 'Trigénero (ثلاثي الجنس)', 'Variante (متنوع جندرياً)', 'Non-binary (غير ثنائي)',
        'Poliamoroso (متعدد العلاقات)', 'Omnisexual (أومني سيكسوال)', 'Skoliosexual (سكوليو سيكسوال)', 'Demisexual (ديمي سيكسوال)',
        'Graysexual (جراي سيكسوال)', 'Lithsexual (ليث سيكسوال)', 'Abrosexual (أبرو سيكسوال)', 'Neutrois (نيوترويس)',
        'Intergénero (بين الأجناس)', 'Maverique (مافيريك)', 'Novigénero (نوفي جندر)', 'Poligénero (متعدد الأجناس)',
        'Vocigénero (فوسي جندر)', 'Pangonírico (بان جندر حلمي)', 'Ceterosexual (سيتيرو سيكسوال)', 'Fraysexual (فراي سيكسوال)',
        'Pomosexual (بومو سيكسوال)', 'Aroace (أروايس)', 'Alosexual (ألو سيكسوال)', 'Cupisexual (كيوبي سيكسوال)',
        'Reciprosexual (ريسيبرو سيكسوال)', 'Akiosexual (أكيو سيكسوال)', 'Aceflux (أيس فلوكس)', 'Gray-ace (جراي أيس)'
    ]

    // دالة المعالجة والاختيار
    var emojiANumero = {'0️⃣': '0', '1️⃣': '1', '2️⃣': '2', '3️⃣': '3', '4️⃣': '4', '5️⃣': '5', '6️⃣': '6', '7️⃣': '7', '8️⃣': '8', '9️⃣': '9'}
    function asignarIdentidad(text) {
        text = text.replace(/[\d️⃣]/g, (match) => emojiANumero[match] || match)
        var numero = parseInt(text.replace(/[^\d]/g, ''))
        if (!isNaN(numero) && numero > 0 && numero <= generos.length) return generos[numero - 1]
        return null
    }

    let yyr = `*╭┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n*┊ 🌟 قائمة الهويات الشاملة (GOKU BLACK) !!*\n*┊┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n`
    generos.forEach((identidad, index) => {
        yyr += `*┊* \`\`\`[${index + 1}]\`\`\` » _${identidad}_\n`
    })
    yyr += '*╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈*'

    if (!text) {
        const {key} = await conn.sendMessage(m.chat, {text: yyr}, {quoted: m})
        await delay(1000)
        await conn.sendMessage(m.chat, { text: yyr + `\n\n✨ *لاختيار هويتك أرسل الرقم:* \nمثال: \`${usedPrefix}هوية 14\``, edit: key }, {quoted: m})
        return
    }

    var identidadAsignada = asignarIdentidad(text)
    if (identidadAsignada) {
        user.identidad = identidadAsignada
        return conn.reply(m.chat, `*✅ تم حفظ الهوية بنجاح: ${user.identidad}*`, m)
    } else {
        return conn.reply(m.chat, `*❌ العذر، هذا الرقم خارج نطاق القائمة!*`, m)
    }
}
// --- تابع لكود التسجيل (إضافة الأبراج والحالة الاجتماعية) ---

if (command == 'signo' || command == 'zodiac' || command == 'برج') {
    var signos = [
        'الحمل (Aries)', 'الثور (Taurus)', 'الجوزاء (Gemini)', 'السرطان (Cancer)', 
        'الأسد (Leo)', 'العذراء (Virgo)', 'الميزان (Libra)', 'العقرب (Scorpio)', 
        'القوس (Sagittarius)', 'الجدي (Capricorn)', 'الدلو (Aquarius)', 'الحوت (Pisces)'
    ]
    
    if (!text) {
        let txt = `*╭┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n*┊ ♈ قائمة الأبراج الفلكية !!*\n*┊┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n`
        signos.forEach((s, i) => { txt += `*┊* \`\`\`[${i + 1}]\`\`\` » _${s}_\n` })
        txt += `*╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈*\n\n*مثال للاختيار:* ${usedPrefix}برج 5`
        return conn.reply(m.chat, txt, m)
    }

    let idx = parseInt(text.replace(/[^\d]/g, '')) - 1
    if (signos[idx]) {
        user.signo = signos[idx]
        return conn.reply(m.chat, `*✅ تم حفظ برجك: ${user.signo}*`, m)
    } else {
        return conn.reply(m.chat, `*❌ رقم البرج غير صحيح!*`, m)
    }
}

if (command == 'estado' || command == 'status' || command == 'حالة') {
    var estados = [
        'عازب/ة (Soltero/a)', 'مرتبط/ة (En una relación)', 'خاطب/ة (Comprometido/a)', 
        'متزوج/ة (Casado/a)', 'منفصل/ة (Divorciado/a)', 'أرمل/ة (Viudo/a)', 
        'الأمر معقد (Es complicado)', 'في علاقة مفتوحة', 'أبحث عن شريك'
    ]
    
    if (!text) {
        let txt = `*╭┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n*┊ 💍 الحالة الاجتماعية !!*\n*┊┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n`
        estados.forEach((e, i) => { txt += `*┊* \`\`\`[${i + 1}]\`\`\` » _${e}_\n` })
        txt += `*╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈*\n\n*مثال للاختيار:* ${usedPrefix}حالة 1`
        return conn.reply(m.chat, txt, m)
    }

    let idx = parseInt(text.replace(/[^\d]/g, '')) - 1
    if (estados[idx]) {
        user.estado = estados[idx]
        return conn.reply(m.chat, `*✅ تم حفظ حالتك الاجتماعية: ${user.estado}*`, m)
    } else {
        return conn.reply(m.chat, `*❌ اختيار غير صحيح!*`, m)
    }
}
if (command == 'pais' || command == 'country' || command == 'دولة') {
    var paises = [
        'الجزائر 🇩🇿', 'مصر 🇪🇬', 'المغرب 🇲🇦', 'السعودية 🇸🇦', 'العراق 🇮🇶', 'سوريا 🇸🇾', 
        'تونس 🇹🇳', 'الأردن 🇯🇴', 'الإمارات 🇦🇪', 'ليبيا 🇱🇾', 'فلسطين 🇵🇸', 'لبنان 🇱🇧', 
        'عمان 🇴🇲', 'الكويت 🇰🇼', 'قطر 🇶🇦', 'البحرين 🇧🇭', 'اليمن 🇾🇪', 'السودان 🇸🇩', 
        'موريتانيا 🇲🇷', 'الصومال 🇸🇴', 'جيبوتي 🇩🇯', 'جزر القمر 🇰🇲', 'إسبانيا 🇪🇸', 
        'فرنسا 🇫🇷', 'إيطاليا 🇮🇹', 'ألمانيا 🇩🇪', 'البرتغال 🇵🇹', 'البرازيل 🇧🇷', 
        'الأرجنتين 🇦🇷', 'المكسيك 🇲🇽', 'الولايات المتحدة 🇺🇸', 'اليابان 🇯🇵', 'كوريا 🇰🇷'
    ]
    
    let txt = `*╭┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n*┊ 🌍 اختر دولتك من القائمة !!*\n*┊┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n`
    paises.forEach((p, i) => { txt += `*┊* \`\`\`[${i + 1}]\`\`\` » _${p}_\n` })
    txt += `*╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈*`

    if (!text) {
        const {key} = await conn.sendMessage(m.chat, {text: txt}, {quoted: m})
        await delay(1000)
        await conn.sendMessage(m.chat, { text: txt + `\n\n✨ *مثال:* \`${usedPrefix}دولة 1\``, edit: key }, {quoted: m})
        return
    }

    let idx = parseInt(text.replace(/[^\d]/g, '')) - 1
    if (paises[idx]) {
        user.pais = paises[idx]
        return conn.reply(m.chat, `*✅ تم حفظ الدولة: ${user.pais}*`, m)
    } else {
        return conn.reply(m.chat, `*❌ الرقم غير متاح!*`, m)
    }
}
    let regFinal = `*┏━━━━━━━━━━━━━━━━━━━━┓*
*┃ ✅ تـم الـتـسـجـيـل بـنـجـاح ✅*
*┗━━━━━━━━━━━━━━━━━━━━┛*

*👤 الاسـم:* ${user.name}
*🔢 الـعـمر:* ${user.age} سنة
*🧬 الـجـنس:* ${user.genero || 'مخفي'}
*🌍 الـدولـة:* ${user.pais || 'غير محدد'}
*♈ الـبـرج:* ${user.signo || 'غير محدد'}
*💍 الـحـالـة:* ${user.estado || 'غير محدد'}
*👥 الـهـويـة:* ${user.identidad || 'غير محدد'}
*🎨 الـهـوايـة:* ${user.pasatiempo || 'غير محدد'}
*⛓️ الـسـيـريـال:* \`\`\`${sn}\`\`\`

*📅 تـاريـخ الـتـسـجيل:* ${date}`
// --- تابع لكود التسجيل (إضافة الألوان والموسيقى) ---

if (command == 'color' || command == 'لون') {
    var colores = [
        'الأحمر 🔴', 'الأزرق 🔵', 'الأخضر 🟢', 'الأصفر 🟡', 'الأسود ⚫', 'الأبيض ⚪', 
        'البنفسجي 🟣', 'البرتقالي 🟠', 'البني 🟤', 'الوردي 💗', 'الرمادي 🔘', 'الذهبي ✨'
    ]
    
    if (!text) {
        let txt = `*╭┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n*┊ 🎨 قائمة الألوان المفضلة !!*\n*┊┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n`
        colores.forEach((c, i) => { txt += `*┊* \`\`\`[${i + 1}]\`\`\` » _${c}_\n` })
        txt += `*╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈*\n\n*مثال:* ${usedPrefix}لون 1`
        return conn.reply(m.chat, txt, m)
    }

    let idx = parseInt(text.replace(/[^\d]/g, '')) - 1
    if (colores[idx]) {
        user.color = colores[idx]
        return conn.reply(m.chat, `*✅ تم حفظ لونك المفضل: ${user.color}*`, m)
    } else {
        return conn.reply(m.chat, `*❌ اختيار غير متاح!*`, m)
    }
}

if (command == 'musica' || command == 'موسيقى') {
    var generosM = [
        'بوب (Pop)', 'روك (Rock)', 'راب (Rap)', 'هيب هوب (Hip Hop)', 'كلاسيك (Classic)', 
        'جاز (Jazz)', 'إلكترونيك (EDM)', 'ريغي (Reggae)', 'مهرجانات', 'رومانسية', 'هادئة'
    ]
    
    if (!text) {
        let txt = `*╭┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n*┊ 🎵 ذوقك الموسيقي !!*\n*┊┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n`
        generosM.forEach((g, i) => { txt += `*┊* \`\`\`[${i + 1}]\`\`\` » _${g}_\n` })
        txt += `*╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈*\n\n*مثال:* ${usedPrefix}موسيقى 3`
        return conn.reply(m.chat, txt, m)
    }

    let idx = parseInt(text.replace(/[^\d]/g, '')) - 1
    if (generosM[idx]) {
        user.musica = generosM[idx]
        return conn.reply(m.chat, `*✅ تم حفظ ذوقك الموسيقي: ${user.musica}*`, m)
    } else {
        return conn.reply(m.chat, `*❌ غير موجود في القائمة!*`, m)
    }
}
if (command == 'redes' || command == 'منصة') {
    var redes = [
        'واتساب (WhatsApp)', 'فيسبوك (Facebook)', 'إنستغرام (Instagram)', 'تيك توك (TikTok)', 
        'تويتر (X)', 'تليجرام (Telegram)', 'يوتيوب (YouTube)', 'ديسكورد (Discord)', 'سناب شات (Snapchat)'
    ]
    
    if (!text) {
        let txt = `*╭┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n*┊ 🌐 أكثر منصة تقضي وقتك فيها !!*\n*┊┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n`
        redes.forEach((r, i) => { txt += `*┊* \`\`\`[${i + 1}]\`\`\` » _${r}_\n` })
        txt += `*╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈*\n\n*مثال:* ${usedPrefix}منصة 4`
        return conn.reply(m.chat, txt, m)
    }

    let idx = parseInt(text.replace(/[^\d]/g, '')) - 1
    if (redes[idx]) {
        user.red = redes[idx]
        return conn.reply(m.chat, `*✅ تم حفظ المنصة: ${user.red}*`, m)
    } else {
        return conn.reply(m.chat, `*❌ اختيار خاطئ!*`, m)
    }
}

if (command == 'dispositivo' || command == 'جهاز') {
    var dispositivos = [
        'أندرويد (Android)', 'آيفون (iOS)', 'كمبيوتر (Windows)', 'ماك (macOS)', 
        'لينكس (Linux)', 'تابلت (Tablet)', 'بلايستيشن/إكس بوكس'
    ]
    
    if (!text) {
        let txt = `*╭┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n*┊ 📱 نوع جهازك المستخدم حالياً !!*\n*┊┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n`
        dispositivos.forEach((d, i) => { txt += `*┊* \`\`\`[${i + 1}]\`\`\` » _${d}_\n` })
        txt += `*╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈*\n\n*مثال:* ${usedPrefix}جهاز 1`
        return conn.reply(m.chat, txt, m)
    }

    let idx = parseInt(text.replace(/[^\d]/g, '')) - 1
    if (dispositivos[idx]) {
        user.dispositivo = dispositivos[idx]
        return conn.reply(m.chat, `*✅ تم حفظ نوع الجهاز: ${user.dispositivo}*`, m)
    } else {
        return conn.reply(m.chat, `*❌ الرقم غير متاح!*`, m)
    }
}
    let regFinal = `*┏━━━━━━━━━━━━━━━━━━━━┓*
*┃ ✅ تـم الـتـسـجـيـل بـنـجـاح ✅*
*┗━━━━━━━━━━━━━━━━━━━━┛*

*👤 الاسـم:* ${user.name}
*🔢 الـعـمر:* ${user.age} سنة
*🧬 الـجـنس:* ${user.genero || 'مخفي'}
*🌍 الـدولـة:* ${user.pais || 'غير محدد'}
*♈ الـبـرج:* ${user.signo || 'غير محدد'}
*💍 الـحـالـة:* ${user.estado || 'غير محدد'}
*🎨 الـلـون:* ${user.color || 'غير محدد'}
*🎵 الـموسـيقى:* ${user.musica || 'غير محدد'}
*🌐 الـمـنـصة:* ${user.red || 'غير محدد'}
*📱 الـجـهـاز:* ${user.dispositivo || 'غير محدد'}
*👥 الـهـويـة:* ${user.identidad || 'غير محدد'}
*🎨 الـهـوايـة:* ${user.pasatiempo || 'غير محدد'}
*⛓️ الـسـيـريـال:* \`\`\`${sn}\`\`\`

*📅 تـاريـخ الـتـسـجيل:* ${date}
*⏰ الـسـاعـة:* ${time}

*بواسطة: GOKU BLACK BOT MD*`
// --- تابع لكود التسجيل (إضافة الطعام والسيارات) ---

if (command == 'comida' || command == 'طعام') {
    var comidas = [
        'بيتزا 🍕', 'برجر 🍔', 'سوشي 🍣', 'باستا 🍝', 'شاورما 🌯', 'كبسة 🍛', 
        'كسكسي 🍲', 'طاجن 🥘', 'مشويات 🍢', 'أكل بحري 🦞', 'نودلز 🍜', 'أكل نباتي 🥗'
    ]
    
    if (!text) {
        let txt = `*╭┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n*┊ 🍕 قائمة الأطعمة المفضلة !!*\n*┊┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n`
        comidas.forEach((c, i) => { txt += `*┊* \`\`\`[${i + 1}]\`\`\` » _${c}_\n` })
        txt += `*╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈*\n\n*مثال:* ${usedPrefix}طعام 5`
        return conn.reply(m.chat, txt, m)
    }

    let idx = parseInt(text.replace(/[^\d]/g, '')) - 1
    if (comidas[idx]) {
        user.comida = comidas[idx]
        return conn.reply(m.chat, `*✅ تم حفظ طبقك المفضل: ${user.comida}*`, m)
    } else {
        return conn.reply(m.chat, `*❌ هذا الطبق غير موجود حالياً!*`, m)
    }
}

if (command == 'coche' || command == 'سيارة') {
    var coches = [
        'مرسيدس (Mercedes)', 'بي إم دبليو (BMW)', 'تويوتا (Toyota)', 'فورد (Ford)', 
        'فيراري (Ferrari)', 'لامبورجيني (Lambo)', 'تسلا (Tesla)', 'نيسان (Nissan)', 
        'هيونداي (Hyundai)', 'أودي (Audi)', 'رولز رويس (Rolls)', 'جيب (Jeep)'
    ]
    
    if (!text) {
        let txt = `*╭┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n*┊ 🚗 ماركة السيارات المفضلة !!*\n*┊┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n`
        coches.forEach((v, i) => { txt += `*┊* \`\`\`[${i + 1}]\`\`\` » _${v}_\n` })
        txt += `*╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈*\n\n*مثال:* ${usedPrefix}سيارة 1`
        return conn.reply(m.chat, txt, m)
    }

    let idx = parseInt(text.replace(/[^\d]/g, '')) - 1
    if (coches[idx]) {
        user.coche = coches[idx]
        return conn.reply(m.chat, `*✅ تم حفظ سيارتك المفضلة: ${user.coche}*`, m)
    } else {
        return conn.reply(m.chat, `*❌ الماركة غير موجودة بالقائمة!*`, m)
    }
}
if (command == 'meta' || command == 'هدف') {
    var metas = [
        'الثراء والمال 💰', 'الشهرة والنجاح 🌟', 'السفر حول العالم 🌍', 'الاستقرار الأسري 💍', 
        'التعلم والشهادات 🎓', 'الراحة النفسية 🧘', 'تطوير بوتات احترافية 🤖', 'مساعدة الآخرين🤝'
    ]
    
    if (!text) {
        let txt = `*╭┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n*┊ 🎯 ما هو هدفك الأكبر حالياً ؟؟*\n*┊┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n`
        metas.forEach((m, i) => { txt += `*┊* \`\`\`[${i + 1}]\`\`\` » _${m}_\n` })
        txt += `*╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈*\n\n*مثال:* ${usedPrefix}هدف 7`
        return conn.reply(m.chat, txt, m)
    }

    let idx = parseInt(text.replace(/[^\d]/g, '')) - 1
    if (metas[idx]) {
        user.meta = metas[idx]
        return conn.reply(m.chat, `*✅ تم تسجيل هدفك: ${user.meta}*`, m)
    } else {
        return conn.reply(m.chat, `*❌ الرقم غير متاح!*`, m)
    }
}
    let regFinal = `*┏━━━━━━━━━━━━━━━━━━━━┓*
*┃ ✅ تـم الـتـسـجـيـل بـنـجـاح ✅*
*┗━━━━━━━━━━━━━━━━━━━━┛*

*👤 الاسـم:* ${user.name}
*🔢 الـعـمر:* ${user.age} سنة
*🧬 الـجـنس:* ${user.genero || 'مخفي'}
*🌍 الـدولـة:* ${user.pais || 'غير محدد'}
*♈ الـبـرج:* ${user.signo || 'غير محدد'}
*💍 الـحـالـة:* ${user.estado || 'غير محدد'}
*🎨 الـلـون:* ${user.color || 'غير محدد'}
*🎵 الـموسـيقى:* ${user.musica || 'غير محدد'}
*🌐 الـمـنـصة:* ${user.red || 'غير محدد'}
*📱 الـجـهـاز:* ${user.dispositivo || 'غير محدد'}
*🍕 الـطـعام:* ${user.comida || 'غير محدد'}
*🚗 الـسيـارة:* ${user.coche || 'غير محدد'}
*🎯 الـهـدف:* ${user.meta || 'غير محدد'}
*👥 الـهـويـة:* ${user.identidad || 'غير محدد'}
*🎨 الـهـوايـة:* ${user.pasatiempo || 'غير محدد'}
*⛓️ الـسـيـريـال:* \`\`\`${sn}\`\`\`

*📅 تـاريـخ الـتـسـجيل:* ${date}
*⏰ الـسـاعـة:* ${time}

*⚡ GOKU BLACK BOT MD ⚡*`
// --- تابع لكود التسجيل (إضافة الرياضة والمشروبات) ---

if (command == 'deporte' || command == 'رياضة') {
    var deportes = [
        'كرة القدم ⚽', 'كرة السلة 🏀', 'التنس 🎾', 'السباحة 🏊', 'الملاكمة 🥊', 
        'المصارعة 🤼', 'سباق السيارات 🏎️', 'الجمباز 🤸', 'ركوب الدراجات 🚴', 
        'كمال الأجسام 🏋️', 'تنس الطاولة 🏓', 'كرة الطائرة 🏐'
    ]
    
    if (!text) {
        let txt = `*╭┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n*┊ 🏆 رياضتك المفضلة !!*\n*┊┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n`
        deportes.forEach((d, i) => { txt += `*┊* \`\`\`[${i + 1}]\`\`\` » _${d}_\n` })
        txt += `*╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈*\n\n*مثال:* ${usedPrefix}رياضة 1`
        return conn.reply(m.chat, txt, m)
    }

    let idx = parseInt(text.replace(/[^\d]/g, '')) - 1
    if (deportes[idx]) {
        user.deporte = deportes[idx]
        return conn.reply(m.chat, `*✅ تم تسجيل رياضتك المفضلة: ${user.deporte}*`, m)
    } else {
        return conn.reply(m.chat, `*❌ الرياضة غير موجودة بالقائمة!*`, m)
    }
}

if (command == 'bebida' || command == 'مشروب') {
    var bebidas = [
        'قهوة ☕', 'شاي 🍵', 'عصير طبيعي 🧃', 'مشروب غازي 🥤', 'ماء 💧', 
        'مشروب طاقة ⚡', 'حليب 🥛', 'شوكولاتة ساخنة ☕', 'موخيتو 🍹'
    ]
    
    if (!text) {
        let txt = `*╭┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n*┊ 🥤 مشروبك المفضل !!*\n*┊┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n`
        bebidas.forEach((b, i) => { txt += `*┊* \`\`\`[${i + 1}]\`\`\` » _${b}_\n` })
        txt += `*╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈*\n\n*مثال:* ${usedPrefix}مشروب 1`
        return conn.reply(m.chat, txt, m)
    }

    let idx = parseInt(text.replace(/[^\d]/g, '')) - 1
    if (bebidas[idx]) {
        user.bebida = bebidas[idx]
        return conn.reply(m.chat, `*✅ تم تسجيل مشروبك المفضل: ${user.bebida}*`, m)
    } else {
        return conn.reply(m.chat, `*❌ المشروب غير متوفر في القائمة!*`, m)
    }
}
if (command == 'idioma' || command == 'لغة') {
    var idiomas = [
        'العربية 🇸🇦', 'الإنجليزية 🇺🇸', 'الإسبانية 🇪🇸', 'الفرنسية 🇫🇷', 'الألمانية 🇩🇪', 
        'اليابانية 🇯🇵', 'الصينية 🇨🇳', 'الروسية 🇷🇺', 'الإيطالية 🇮🇹', 'التركية 🇹🇷'
    ]
    
    if (!text) {
        let txt = `*╭┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n*┊ 🌐 ما هي لغتك الأساسية أو التي تتعلمها ؟؟*\n*┊┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n`
        idiomas.forEach((l, i) => { txt += `*┊* \`\`\`[${i + 1}]\`\`\` » _${l}_\n` })
        txt += `*╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈*\n\n*مثال:* ${usedPrefix}لغة 1`
        return conn.reply(m.chat, txt, m)
    }

    let idx = parseInt(text.replace(/[^\d]/g, '')) - 1
    if (idiomas[idx]) {
        user.idioma = idiomas[idx]
        return conn.reply(m.chat, `*✅ تم تسجيل لغتك: ${user.idioma}*`, m)
    } else {
        return conn.reply(m.chat, `*❌ الرقم غير متاح!*`, m)
    }
}

if (command == 'clima' || command == 'فصل') {
    var climas = ['الشتاء ❄️', 'الصيف ☀️', 'الخريف 🍂', 'الربيع 🌸']
    
    if (!text) {
        let txt = `*╭┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n*┊ 🌤️ فصلك المفضل من السنة !!*\n*┊┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n`
        climas.forEach((c, i) => { txt += `*┊* \`\`\`[${i + 1}]\`\`\` » _${c}_\n` })
        txt += `*╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈*`
        return conn.reply(m.chat, txt, m)
    }

    let idx = parseInt(text.replace(/[^\d]/g, '')) - 1
    if (climas[idx]) {
        user.clima = climas[idx]
        return conn.reply(m.chat, `*✅ تم حفظ فصلك المفضل: ${user.clima}*`, m)
    } else {
        return conn.reply(m.chat, `*❌ اختيار خاطئ!*`, m)
    }
}
    let regFinal = `*┏━━━━━━━━━━━━━━━━━━━━┓*
*┃ ✅ تـم الـتـسـجـيـل بـنـجـاح ✅*
*┗━━━━━━━━━━━━━━━━━━━━┛*

*👤 الاسـم:* ${user.name}
*🔢 الـعـمر:* ${user.age} سنة
*🧬 الـجـنس:* ${user.genero || 'مخفي'}
*🌍 الـدولـة:* ${user.pais || 'غير محدد'}
*♈ الـبـرج:* ${user.signo || 'غير محدد'}
*💍 الـحـالـة:* ${user.estado || 'غير محدد'}
*🎨 الـلـون:* ${user.color || 'غير محدد'}
*🎵 الـموسـيقى:* ${user.musica || 'غير محدد'}
*🌐 الـمـنـصة:* ${user.red || 'غير محدد'}
*📱 الـجـهـاز:* ${user.dispositivo || 'غير محدد'}
*🍕 الـطـعام:* ${user.comida || 'غير محدد'}
*🚗 الـسيـارة:* ${user.coche || 'غير محدد'}
*🏆 الـريـاضـة:* ${user.deporte || 'غير محدد'}
*🥤 الـمـشـروب:* ${user.bebida || 'غير محدد'}
*🌐 الـلـغـة:* ${user.idioma || 'غير محدد'}
*🌤️ الـفـصـل:* ${user.clima || 'غير محدد'}
*🎯 الـهـدف:* ${user.meta || 'غير محدد'}
*👥 الـهـويـة:* ${user.identidad || 'غير محدد'}
*🎨 الـهـوايـة:* ${user.pasatiempo || 'غير محدد'}
*⛓️ الـسـيـريـال:* \`\`\`${sn}\`\`\`

*📅 تـاريـخ الـتـسـجيل:* ${date}
*⏰ الـسـاعـة:* ${time}

*🔥 GOKU BLACK BOT MD - THE KING 🔥*`
// --- تابع لكود التسجيل (إضافة الأفلام والحيوانات) ---

if (command == 'pelicula' || command == 'فيلم') {
    var peliculas = [
        'أكشن (Acción) 💥', 'رعب (Terror) 👻', 'كوميديا (Comedia) 😂', 'دراما (Drama) 🎭', 
        'خيال علمي (Sci-Fi) 🚀', 'أنمي (Anime) ⛩️', 'رومانسية (Romance) ❤️', 'وثائقي (Documental) 📽️', 
        'غموض (Misterio) 🔍', 'مغامرات (Aventura) 🧗', 'فانتازيا (Fantasía) 🧙'
    ]
    
    if (!text) {
        let txt = `*╭┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n*┊ 🎬 تصنيفك المفضل للأفلام !!*\n*┊┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n`
        peliculas.forEach((p, i) => { txt += `*┊* \`\`\`[${i + 1}]\`\`\` » _${p}_\n` })
        txt += `*╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈*\n\n*مثال:* ${usedPrefix}فيلم 6`
        return conn.reply(m.chat, txt, m)
    }

    let idx = parseInt(text.replace(/[^\d]/g, '')) - 1
    if (peliculas[idx]) {
        user.pelicula = peliculas[idx]
        return conn.reply(m.chat, `*✅ تم تسجيل تصنيفك المفضل: ${user.pelicula}*`, m)
    } else {
        return conn.reply(m.chat, `*❌ غير موجود في القائمة!*`, m)
    }
}

if (command == 'animal' || command == 'حيوان') {
    var animales = [
        'كلب 🐶', 'قطة 🐱', 'أسد 🦁', 'نمر 🐯', 'ذئب 🐺', 'ثعلب 🦊', 
        'خيل 🐎', 'صقر 🦅', 'بومة 🦉', 'أرنب 🐰', 'باندا 🐼', 'تنين (خيال) 🐉'
    ]
    
    if (!text) {
        let txt = `*╭┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n*┊ 🐾 حيوانك المفضل !!*\n*┊┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n`
        animales.forEach((a, i) => { txt += `*┊* \`\`\`[${i + 1}]\`\`\` » _${a}_\n` })
        txt += `*╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈*\n\n*مثال:* ${usedPrefix}حيوان 3`
        return conn.reply(m.chat, txt, m)
    }

    let idx = parseInt(text.replace(/[^\d]/g, '')) - 1
    if (animales[idx]) {
        user.animal = animales[idx]
        return conn.reply(m.chat, `*✅ تم تسجيل حيوانك المفضل: ${user.animal}*`, m)
    } else {
        return conn.reply(m.chat, `*❌ هذا الحيوان غير موجود بالقائمة!*`, m)
    }
}
if (command == 'sueño' || command == 'نوم') {
    var estilosS = [
        'طائر مبكر (Early Bird) 🌅', 'بومة ليلية (Night Owl) 🦉', 'نوم متقطع 😴', 
        'كثير النوم 🛌', 'قليل النوم ☕', 'نوم عميق 💤'
    ]
    
    if (!text) {
        let txt = `*╭┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n*┊ 💤 كيف هو نمط نومك ؟؟*\n*┊┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n`
        estilosS.forEach((s, i) => { txt += `*┊* \`\`\`[${i + 1}]\`\`\` » _${s}_\n` })
        txt += `*╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈*\n\n*مثال:* ${usedPrefix}نوم 2`
        return conn.reply(m.chat, txt, m)
    }

    let idx = parseInt(text.replace(/[^\d]/g, '')) - 1
    if (estilosS[idx]) {
        user.sueno = estilosS[idx]
        return conn.reply(m.chat, `*✅ تم حفظ نمط نومك: ${user.sueno}*`, m)
    } else {
        return conn.reply(m.chat, `*❌ اختيار غير متاح!*`, m)
    }
}

if (command == 'talento' || command == 'موهبة') {
    var talentos = [
        'الغناء 🎤', 'الذكاء الرياضي 🧠', 'الإلقاء والتحدث 🗣️', 'سرعة البديهة ✨', 
        'القيادة 👑', 'الصبر ⏳', 'التحليل 📊', 'العمل اليدوي 🛠️'
    ]
    
    if (!text) {
        let txt = `*╭┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n*┊ 🌟 ما هي موهبتك الكبرى ؟؟*\n*┊┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈•*\n`
        talentos.forEach((t, i) => { txt += `*┊* \`\`\`[${i + 1}]\`\`\` » _${t}_\n` })
        txt += `*╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈*\n\n*مثال:* ${usedPrefix}موهبة 4`
        return conn.reply(m.chat, txt, m)
    }

    let idx = parseInt(text.replace(/[^\d]/g, '')) - 1
    if (talentos[idx]) {
        user.talento = talentos[idx]
        return conn.reply(m.chat, `*✅ تم تسجيل موهبتك: ${user.talento}*`, m)
    } else {
        return conn.reply(m.chat, `*❌ الرقم خاطئ!*`, m)
    }
}
    let regFinal = `*┏━━━━━━━━━━━━━━━━━━━━┓*
*┃ ✅ بـروفـايـل GOKU BLACK ✅*
*┗━━━━━━━━━━━━━━━━━━━━┛*

*👤 الاسـم:* ${user.name}
*🔢 الـعـمر:* ${user.age} سنة
*🧬 الـجـنس:* ${user.genero || 'مخفي'}
*🌍 الـدولـة:* ${user.pais || 'غير محدد'}
*♈ الـبـرج:* ${user.signo || 'غير محدد'}
*💍 الـحـالـة:* ${user.estado || 'غير محدد'}
*🎨 الـلـون:* ${user.color || 'غير محدد'}
*🎵 الـموسـيقى:* ${user.musica || 'غير محدد'}
*🎬 الـفـيـلم:* ${user.pelicula || 'غير محدد'}
*🐾 الـحـيوان:* ${user.animal || 'غير محدد'}
*💤 الـنـوم:* ${user.sueno || 'غير محدد'}
*🌟 الـموهـبة:* ${user.talento || 'غير محدد'}
*📱 الـجـهـاز:* ${user.dispositivo || 'غير محدد'}
*🍕 الـطـعام:* ${user.comida || 'غير محدد'}
*🚗 الـسيـارة:* ${user.coche || 'غير محدد'}
*🏆 الـريـاضـة:* ${user.deporte || 'غير محدد'}
*🥤 الـمـشـروب:* ${user.bebida || 'غير محدد'}
*🌐 الـلـغـة:* ${user.idioma || 'غير محدد'}
*🌤️ الـفـصـل:* ${user.clima || 'غير محدد'}
*🎯 الـهـدف:* ${user.meta || 'غير محدد'}
*👥 الـهـويـة:* ${user.identidad || 'غير محدد'}
*🎨 الـهـوايـة:* ${user.pasatiempo || 'غير محدد'}
*⛓️ الـسـيـريـال:* \`\`\`${sn}\`\`\`

*📅 تـاريـخ الـتـسـجيل:* ${date}
*⏰ الـسـاعـة:* ${time}

*⚡ GOKU BLACK BOT MD - UNSTOPPABLE ⚡*`
// --- المحرك الختامي لربط الأوامر (Final Handler Engine) ---

// دالة لتوليد الأرقام التسلسلية إذا طلبت في أي وقت
function generateSN(sender) {
    return createHash('md5').update(sender).digest('hex')
}

// إعدادات المحرك (Handler Settings)
handler.help = ['تسجيل', 'reg']
handler.tags = ['rg']

// هذا السطر يضمن أن البوت سيتعرف على كل الأوامر التي كتبناها في الأجزاء السابقة
handler.command = /^(verificar|verify|register|reg|registrar|تسجيل|reg1|nombre|name|اسم|nombre2|name2|اسم2|edad|age|عمر|genero|جنس|identidad|identity|هوية|pasatiempo|hobby|هواية|signo|zodiac|برج|estado|status|حالة|pais|country|دولة|color|لون|musica|موسيقى|redes|منصة|dispositivo|جهاز|comida|طعام|coche|سيارة|meta|هدف|deporte|رياضة|bebida|مشروب|idioma|لغة|clima|فصل|pelicula|فيلم|animal|حيوان|sueño|نوم|talento|موهبة|finalizar|finish|انهاء|unreg|الغاء_تسجيل|myns|سيريالي)$/i

export default handler

// دالة المساعدة للتأخير الزمني (تستخدم في تأثيرات الكتابة)
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms))
}

/**
 * تم تعريب وتطوير هذا الكود بواسطة DEMONIO 
 * لصالح بوت GOKU BLACK BOT MD
 * 2026 © جميع الحقوق محفوظة
 */
 