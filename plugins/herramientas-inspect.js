import { getUrlFromDirectPath } from '@whiskeysockets/baileys'
import _ from 'lodash'
import axios from 'axios'

let handler = async (m, {conn, command, usedPrefix, args, text}) => {
    const channelUrl = text?.match(/(?:https:\/\/)?(?:www\.)?(?:chat\.|wa\.)?whatsapp\.com\/(?:channel\/|joinchat\/)?([0-9A-Za-z]{22,24})/i)?.[1]
    
    if (!text) return await m.reply('*⚠️ تنبيه:* يرجى إدخال رابط (مجموعة، مجتمع، أو قناة) واتساب للحصول على المعلومات.')

    let pp, inviteCode
    
    // دالة تنسيق التاريخ
    const formatDate = (n) => {
        const date = new Date(n > 1e12 ? n : n * 1000)
        return date.toLocaleDateString('ar-EG', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })
    }

    const MetadataGroupInfo = async (res) => {
        let nameCommunity = 'لا ينتمي لأي مجتمع'
        pp = await conn.profilePictureUrl(res.id, 'image').catch(() => null)
        
        let caption = `
*🔍 فاحص المجموعات الذكي*

*🆔 المعرف:* ${res.id || 'غير معروف'}
*👑 المؤسس:* ${res.owner ? `@${res.owner.split('@')[0]}` : 'غير معروف'} 
*📅 أنشئ في:* ${res.creation ? formatDate(res.creation) : 'غير معروف'}

*🏷️ الاسم:* ${res.subject || 'بدون اسم'}
*📄 الوصف:* ${res.desc || 'لا يوجد وصف'}

*👥 الأعضاء:* ${res.size || 'غير معروف'}
*🛡️ المشرفين:* ${res.participants ? res.participants.filter(u => u.admin).length : 'غير معروف'}

*✨ إعدادات متقدمة:*
- *الموافقة على الأعضاء:* ${res.joinApprovalMode ? '✅' : '❌'}
- *إرسال الرسائل (للمشرفين فقط):* ${res.announce ? '✅' : '❌'}
- *تعديل المعلومات:* ${res.restrict ? '✅' : '❌'}
`.trim()
        return caption
    }

    let info
    try {
        // محاولة فحص الرابط كمجموعة
        const inviteUrl = text?.match(/(?:https:\/\/)?(?:www\.)?(?:chat\.|wa\.)?whatsapp\.com\/(?:invite\/|joinchat\/)?([0-9A-Za-z]{22,24})/i)?.[1]
        if (inviteUrl) {
            let inviteInfo = await conn.groupGetInviteInfo(inviteUrl)
            info = await MetadataGroupInfo(inviteInfo)
        }
    } catch (e) {
        console.log('ليس رابط مجموعة أو حدث خطأ')
    }

    if (info) {
        await conn.sendMessage(m.chat, {
            text: info,
            contextInfo: {
                mentionedJid: conn.parseMention(info),
                externalAdReply: {
                    title: '🕵️ فاحص مجموعات واتساب',
                    body: 'GOKU BLACK BOT MD',
                    thumbnailUrl: pp || 'https://telegra.ph/file/2d1134706593b49704e6e.jpg',
                    sourceUrl: text,
                    mediaType: 1
                }
            }
        }, { quoted: m })
    } else {
        // فحص الرابط كقناة (Newsletter)
        if (!channelUrl) return await m.reply('*❌ خطأ:* الرابط غير صالح أو لا يتبع لقناة أو مجموعة واتساب.')
        
        try {
            let newsletterInfo = await conn.newsletterMetadata('invite', channelUrl).catch(() => null)
            if (!newsletterInfo) return await m.reply('*📍 عذراً:* لم يتم العثory على بيانات لهذه القناة.')

            let caption = `
*📢 فاحص القنوات الذكي*

*🏷️ الاسم:* ${newsletterInfo.name || 'بدون اسم'}
*📜 الوصف:* ${newsletterInfo.description || 'لا يوجد وصف'}
*📅 تاريخ الإنشاء:* ${formatDate(newsletterInfo.creation_time)}
*📌 الحالة:* ${newsletterInfo.state === 'ACTIVE' ? 'نشطة ✅' : 'معطلة ❌'}
*👥 المتابعين:* ${newsletterInfo.subscribers ? newsletterInfo.subscribers.toLocaleString() : 'مخفي'}
*✅ التوثيق:* ${newsletterInfo.verification === 'VERIFIED' ? 'موثقة' : 'غير موثقة'}
`.trim()

            pp = newsletterInfo.preview ? getUrlFromDirectPath(newsletterInfo.preview) : 'https://telegra.ph/file/2d1134706593b49704e6e.jpg'

            await conn.sendMessage(m.chat, {
                text: caption,
                contextInfo: {
                    externalAdReply: {
                        title: '🕵️ فاحص قنوات واتساب',
                        body: 'GOKU BLACK BOT MD',
                        thumbnailUrl: pp,
                        sourceUrl: text,
                        mediaType: 1
                    }
                }
            }, { quoted: m })
        } catch (e) {
            m.reply('*❌ خطأ:* حدثت مشكلة أثناء فحص القناة.')
        }
    }
}

handler.help = ['inspect <link>']
handler.tags = ['tools']
// إضافة "فحص" و "تحقيق" كأوامر عربية
handler.command = /^(superinspect|inspect|revisar|inspeccionar|فحص|تحقيق)$/i
handler.register = true

export default handler
