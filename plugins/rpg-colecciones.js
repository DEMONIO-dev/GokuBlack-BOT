let handler = async (m, { command, usedPrefix, DevMode, args, conn }) => {
    // نظام التقييم بالعربية
    const valoracion = {
        valorar1: 'عالية جداً 80% - 100% 🌟',
        valorar2: 'عالية 60% - 79% ✨',
        valorar3: 'متوسطة 40% - 59% ⚡',
        valorar4: 'منخفضة 20% - 39% 📉',
        valorar5: 'منخفضة جداً 0% - 19% ❌'
    }

    // تصنيفات الموارد والمعلومات
    const categorias = {
        exp: {
            titulo: '📊 نظام الخبرة (XP)',
            descripcion: 'تستخدم لرفع المستوى (Level) وفتح ميزات جديدة في البوت.',
            utilidad: valoracion.valorar1,
            obtencion: 'عن طريق التفاعل، الصيد، والمهام اليومية.'
        },
        stamina: {
            titulo: '🔋 نظام الطاقة (Stamina)',
            descripcion: 'الوقود اللازم للقيام بالمغامرات والصيد.',
            utilidad: 'أساسية جداً للعب',
            obtencion: 'تتجدد تلقائياً مع مرور الوقت أو بشراء المشروبات.'
        }
    }

    // تنسيق الرسالة النهائية
    let info = `*🗂️ موسوعة GOKU BLACK RPG*\n\n`
    info += `*${categorias.exp.titulo}*\n`
    info += `📝 *الوصف:* ${categorias.exp.descripcion}\n`
    info += `⭐ *الأهمية:* ${categorias.exp.utilidad}\n`
    info += `📍 *كيفية الحصول عليها:* ${categorias.exp.obtencion}\n`
    info += `━━━━━━━━━━━━━━━━━━━━\n`
    info += `*${categorias.stamina.titulo}*\n`
    info += `📝 *الوصف:* ${categorias.stamina.descripcion}\n`
    info += `⭐ *الأهمية:* ${categorias.stamina.utilidad}\n`
    info += `📍 *كيفية الحصول عليها:* ${categorias.stamina.obtencion}\n`

    await conn.reply(m.chat, info, m, {
        contextInfo: {
            externalAdReply: {
                title: '📖 دليل نظام RPG - غوكو بلاك',
                body: 'تعرف على مواردك وكيفية تطوير حسابك',
                thumbnailUrl: 'https://telegra.ph/file/bb6768e019760933dadc7.jpg',
                sourceUrl: 'https://whatsapp.com/channel/0029VajVvLh65yD79998vA1S',
                mediaType: 1
            }
        }
    })
}

handler.help = ['inforpg']
handler.tags = ['rpg']
handler.command = /^(colección|coleccion|inforpg|set|collection|معلومات_ر بي جي|موسوعة)$/i

export default handler
