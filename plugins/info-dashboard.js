let handler = async (m, {conn}) => {
    // جلب البيانات وترتيبها حسب الأكثر استخداماً
    let stats = Object.entries(db.data.stats).map(([key, val]) => {
        let name = Array.isArray(plugins[key]?.help) ? plugins[key]?.help?.join(' , ') : plugins[key]?.help || key

        if (/exec/.test(name)) return
        return {name, ...val}
    }).filter(v => v) // تصفية القيم الفارغة

    stats = stats.sort((a, b) => b.total - a.total)

    // عرض أفضل 10 أوامر فقط
    var txt = stats.slice(0, 10).map(({name, total}) => {
        return `┏━━━━━━━━━━━━━━━━┓\n┃ 🔥 *الأمر:* ${name}\n┃ 📊 *الاستخدام:* ${total} مرة\n┗━━━━━━━━━━━━━━━━┛`
    }).join`\n\n`

    let dashboardMsg = `⚡ *إحصائيات GOKU BLACK BOT*\n*أكثر 10 أوامر استخداماً في الأكوان:*\n\n${txt}\n\n> *قوة التدمير: 100%*`
    
    m.reply(dashboardMsg)
}

handler.help = ['dashboard']
handler.tags = ['info']
// أوامر التشغيل: لوحة، الاحصائيات، dashboard
handler.command = /^(dashboard|لوحة|الاحصائيات|الأوامر|اوامر|الاوامر|menu)$/i

export default handler

/**
 * دالة لتحليل الوقت (تعريب كامل)
 */
export function parseMs(ms) {
    if (typeof ms !== 'number') throw 'يجب أن يكون المعامل رقماً'
    return {
        أيام: Math.trunc(ms / 86400000),
        ساعات: Math.trunc(ms / 3600000) % 24,
        دقائق: Math.trunc(ms / 60000) % 60,
        ثواني: Math.trunc(ms / 1000) % 60
    }
}

/**
 * دالة عرض الوقت المنقضي بالعربية
 */
export function getTime(ms) {
    let now = parseMs(+new Date() - ms)
    if (now.أيام) return `منذ ${now.أيام} يوم`
    else if (now.ساعات) return `منذ ${now.ساعات} ساعة`
    else if (now.دقائق) return `منذ ${now.دقائق} دقيقة`
    else return 'منذ ثوانٍ قليلية'
}
