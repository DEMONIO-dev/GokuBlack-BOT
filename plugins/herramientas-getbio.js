import moment from 'moment-timezone'
import _ from 'lodash'

const handler = async (m, { conn, usedPrefix, command }) => {
    // تحديد الشخص المستهدف (منشن، رد، أو صاحب الأمر)
    let who = m.isGroup ? _.get(m, 'mentionedJid[0]', m.quoted?.sender || m.sender) : m.sender

    try {
        // جلب حالة (Bio) المستخدم من خوادم واتساب
        let bios = await conn.fetchStatus(who)
        bios = _.castArray(bios)

        let messages = _.map(bios, (bio) => {
            // تنسيق التاريخ بشكل احترافي
            let setAt = moment.utc(bio.setAt, 'YYYY-MM-DDTHH:mm:ssZ').tz('Asia/Riyadh').format('YYYY-MM-DD') || 'غير محدد'
            
            return `*👤 المستخدم:* @${who.split('@')[0]}\n*📝 السيرة الذاتية:* ${bio.status || 'لا توجد سيرة'}\n*📅 تاريخ التحديث:* ${setAt}`
        }).join('\n\n')

        // إرسال النتيجة مع المنشن
        await conn.reply(m.chat, messages, m, { mentions: [who] })

    } catch (error) {
        console.error(error)
        throw `*❌ خطأ:* لم يتمكن البوت من جلب السيرة الذاتية لهذا المستخدم. قد تكون الخصوصية مفعلة.`
    }
}

handler.help = ['getbio <@user>']
handler.tags = ['tools']
// إضافة "بايو" و "الحالة" كأوامر عربية
handler.command = /^(getb?io|بايو|الحالة)$/i

export default handler
