import syntaxerror from 'syntax-error'
import { format } from 'util'
import { fileURLToPath } from 'url'
import { dirname } from 'path'
import { createRequire } from 'module'

const __dirname = dirname(fileURLToPath(import.meta.url))
const require = createRequire(__dirname)

let handler = async (m, _2) => {
    // منع البوت من الرد على نفسه لتجنب الحلقات اللانهائية
    if (m.fromMe) return 
    
    let { conn, isROwner, usedPrefix, noPrefix, args, groupMetadata } = _2
    
    // الأمان: هذا الأمر متاح فقط لـ DEMONIO (المطور الأساسي)
    if (!isROwner) return 

    let _return
    let _syntax = ''
    // إذا بدأ الأمر بـ => فإنه يعيد القيمة مباشرة (Return)
    let _text = (/^=/.test(usedPrefix) ? 'return ' : '') + noPrefix
    let old = m.exp * 1

    try {
        let i = 15
        let f = { exports: {} }
        
        // إنشاء دالة تنفيذ ديناميكية
        let exec = new (async () => {}).constructor(
            'print',
            'm',
            'handler',
            'require',
            'conn',
            'Array',
            'process',
            'args',
            'groupMetadata',
            'module',
            'exports',
            'argument',
            _text
        )

        _return = await exec.call(
            conn,
            (...args) => {
                if (--i < 1) return
                console.log(...args)
                return conn.reply(m.chat, format(...args), m)
            },
            m,
            handler,
            require,
            conn,
            CustomArray,
            process,
            args,
            groupMetadata,
            f,
            f.exports,
            [conn, _2]
        )
    } catch (e) {
        // فحص وجود أخطاء في الصياغة (Syntax)
        let err = syntaxerror(_text, 'Execution Function', {
            allowReturnOutsideFunction: true,
            allowAwaitOutsideFunction: true,
            sourceType: 'module'
        })
        if (err) _syntax = '```⚠️ خطأ في الصياغة:```\n\n' + '```' + err + '```\n\n'
        _return = e
    } finally {
        // إرسال النتيجة النهائية
        conn.reply(m.chat, _syntax + format(_return), m)
        m.exp = old
    }
}

handler.help = ['> ', '=> ']
handler.tags = ['advanced']
handler.customPrefix = /^=?> /
handler.command = /(?:)/i
handler.rowner = true // حصري للمطور الرئيسي فقط

export default handler

// مصفوفة مخصصة لحماية الذاكرة من العمليات الضخمة جداً
class CustomArray extends Array {
    constructor(...args) {
        if (typeof args[0] == 'number') return super(Math.min(args[0], 10000))
        else return super(...args)
    }
}
