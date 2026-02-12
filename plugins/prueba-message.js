import pkg from '@whiskeysockets/baileys'
const { generateWAMessageFromContent, proto } = pkg

var handler = async (m, { conn, usedPrefix }) => {
    // بناء الرسالة التفاعلية المتقدمة
    let msg = generateWAMessageFromContent(m.chat, {
        viewOnceMessage: {
            message: {
                messageContextInfo: {
                    deviceListMetadata: {},
                    deviceListMetadataVersion: 2
                },
                interactiveMessage: proto.Message.InteractiveMessage.create({
                    body: proto.Message.InteractiveMessage.Body.create({
                        text: "*مرحباً بك في لوحة تحكم GOKU BLACK BOT MD⚡*\n\nاختر من الأزرار التفاعلية أدناه لتجربة مميزات المطور DEMONIO."
                    }),
                    footer: proto.Message.InteractiveMessage.Footer.create({
                        text: "Powered by: DEMONIO 👑"
                    }),
                    header: proto.Message.InteractiveMessage.Header.create({
                        title: "🛠️ مركز الأوامر المتطور",
                        subtitle: "GOKU BLACK",
                        hasMediaAttachment: false
                    }),
                    nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
                        buttons: [
                            {
                                // زر القائمة المنسدلة
                                name: 'single_select',
                                buttonParamsJson: '{"title":"فتح القائمة 📋","sections":[{"title":"الأقسام الأساسية","highlight_label":"جديد ✨","rows":[{"header":"الأوامر","title":"قائمة الأوامر","description":"عرض جميع مهام البوت","id":"' + usedPrefix + 'menu"},{"header":"المطور","title":"تواصل مع المالك","description":"للاستفسارات والطلبات","id":"' + usedPrefix + 'owner"}]}]}'
                            },
                            {
                                // زر الرد السريع
                                name: 'quick_reply',
                                buttonParamsJson: '{"display_text":"سرعة البوت 🚀","id":"' + usedPrefix + 'ping"}'
                            },
                            {
                                // زر رابط خارجي
                                name: 'cta_url',
                                buttonParamsJson: '{"display_text":"قناة المطور 📢","url":"https://whatsapp.com/channel/0029Va9y69S89ini7YpS942S","merchant_url":"https://www.google.com"}'
                            },
                            {
                                // زر نسخ كود
                                name: 'cta_copy',
                                buttonParamsJson: '{"display_text":"نسخ رابط البوت 🔗","id":"copy_link","copy_code":"https://wa.me/' + conn.user.jid.split('@')[0] + '"}'
                            },
                            {
                                // زر إرسال الموقع
                                name: 'send_location',
                                buttonParamsJson: ''
                            },
                            {
                                // زر اتصال هاتفي
                                name: 'cta_call',
                                buttonParamsJson: '{"display_text":"اتصال بالمطور 📞","id":"' + usedPrefix + 'owner"}'
                            }
                        ]
                    })
                })
            }
        }
    }, { quoted: m })

    // إرسال الرسالة عبر نظام التتابع (Relay) لضمان وصولها بكافة خصائصها
    await conn.relayMessage(msg.key.remoteJid, msg.message, { messageId: msg.key.id })
}

handler.help = ['mboton']
handler.tags = ['owner']
// تعريب الأوامر
handler.command = /^(mboton|أزرار|ازرار_متقدمة)$/i

export default handler
