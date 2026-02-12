import { createHash } from 'crypto'

let handler = async function (m, {args}) {
// التحقق مما إذا كان المستخدم قد أدخل الرقم التسلسلي
if (!args[0])
throw `*⚠️ يرجى إدخال الرقم التسلسلي الخاص بك!*\n\nإذا كنت لا تعرفه، استخدم الأمر: *#سيريالي*`

let user = global.db.data.users[m.sender]
// إنشاء الرقم التسلسلي للمقارنة (أول 6 أرقام كما فعلنا سابقاً)
let sn = createHash('md5').update(m.sender).digest('hex').slice(0, 6)

// التحقق من صحة الرقم التسلسلي المدخل
if (args[0] !== sn)
throw `*❌ الرقم التسلسلي غير صحيح!*\n\nتأكد من الرقم أو استخدم أمر *#سيريالي* للحصول عليه.`

// إعادة ضبط بيانات المستخدم وإلغاء تسجيله
global.db.data.users[m.sender]['registroC'] = false
global.db.data.users[m.sender]['registroR'] = false
user.name = 0
user.age = 0
user.genero = 0
user.identidad = 0
user.pasatiempo = 0
user.premLimit = 1
user.tiempo = 0
user.descripcion = 0
user.registered = false

m.reply(`*✅ تم إلغاء تسجيلك بنجاح من GOKU BLACK BOT MD.*\n\nيمكنك التسجيل من جديد في أي وقت! 😪`)
}

handler.help = ['unreg <رقم السيريال>']
handler.tags = ['xp']
handler.command = /^unreg(ister)?|حذف_تسجيلي|الغاء_التسجيل$/i
handler.register = true

export default handler
