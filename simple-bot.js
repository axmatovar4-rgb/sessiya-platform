// SODDA TELEGRAM BOT - Buyruqlarga Javob Beradi
// Replit da ishlatish uchun

const https = require('https');

// Bu ma'lumotlarni Replit Secrets ga qo'ying
const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '9003901707:AAF1L3SVWlWfLhyDNEvVfJns0Y0MH7K3ANo';

console.log('🤖 Bot ishga tushmoqda...');
console.log(`Token: ${BOT_TOKEN.substring(0, 10)}...`);

// Xabar yuborish
function sendMessage(chatId, text) {
  const data = JSON.stringify({
    chat_id: chatId,
    text: text,
    parse_mode: 'HTML'
  });

  const options = {
    hostname: 'api.telegram.org',
    path: `/bot${BOT_TOKEN}/sendMessage`,
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': data.length
    }
  };

  const req = https.request(options, (res) => {
    if (res.statusCode === 200) {
      console.log('✅ Xabar yuborildi');
    } else {
      console.log(`❌ Xato: ${res.statusCode}`);
    }
  });

  req.on('error', (error) => {
    console.error('❌ Xato:', error.message);
  });

  req.write(data);
  req.end();
}

// Yangilanishlarni olish
function getUpdates(offset = 0) {
  https.get(`https://api.telegram.org/bot${BOT_TOKEN}/getUpdates?offset=${offset}&timeout=30`, (res) => {
    let data = '';

    res.on('data', (chunk) => {
      data += chunk;
    });

    res.on('end', () => {
      try {
        const response = JSON.parse(data);
        
        if (response.ok && response.result.length > 0) {
          response.result.forEach(update => {
            if (update.message && update.message.text) {
              const chatId = update.message.chat.id;
              const text = update.message.text;
              const name = update.message.from.first_name;

              console.log(`📩 ${name}: ${text}`);

              // Buyruqlarga javob
              if (text === '/start') {
                sendMessage(chatId, 
                  `🎓 <b>Assalomu aleykum, ${name}!</b>\n\n` +
                  `SESSIYA BOT ga xush kelibsiz!\n\n` +
                  `📚 Lotin tili va tibbiyot terminologiyasi fanidan tayyorlanish platformasi.\n\n` +
                  `<b>Buyruqlar:</b>\n` +
                  `/help - Yordam\n` +
                  `/info - Ma'lumot\n` +
                  `/contact - Aloqa\n\n` +
                  `Savollaringiz bo'lsa yozing! 💬`
                );
              } else if (text === '/help') {
                sendMessage(chatId,
                  `📖 <b>Yordam</b>\n\n` +
                  `Bu bot Lotin tili imtihoniga tayyorlanish uchun yaratilgan.\n\n` +
                  `<b>Qanday ishlaydi:</b>\n` +
                  `• Testlar topshiring\n` +
                  `• Natijalarni ko'ring\n` +
                  `• Sertifikat oling\n` +
                  `• Reytingda raqobatlashing\n\n` +
                  `Batafsil ma'lumot uchun /info ni yuboring.`
                );
              } else if (text === '/info') {
                sendMessage(chatId,
                  `ℹ️ <b>SESSIYA BOT</b>\n\n` +
                  `🎯 <b>Maqsad:</b> Talabalarning imtihonga tayyorgarligini oshirish\n\n` +
                  `📊 <b>Statistika:</b>\n` +
                  `• 3 ta test kategoriyasi\n` +
                  `• 100+ savollar bazasi\n` +
                  `• Rangli sertifikatlar\n` +
                  `• TOP-3 reyting\n\n` +
                  `🔒 To'liq xavfsiz va bepul!`
                );
              } else if (text === '/contact') {
                sendMessage(chatId,
                  `📞 <b>Aloqa</b>\n\n` +
                  `Savollar yoki takliflaringiz bo'lsa:\n\n` +
                  `📧 Email: support@sessiyabot.uz\n` +
                  `📱 Telegram: @sessiya_support\n\n` +
                  `Tez orada javob beramiz! ✅`
                );
              } else if (text.startsWith('/')) {
                sendMessage(chatId,
                  `❓ Noma'lum buyruq.\n\n` +
                  `Mavjud buyruqlar:\n` +
                  `/start - Boshlash\n` +
                  `/help - Yordam\n` +
                  `/info - Ma'lumot\n` +
                  `/contact - Aloqa`
                );
              } else {
                sendMessage(chatId,
                  `Salom ${name}! 👋\n\n` +
                  `Buyruqlarni ko'rish uchun /help ni yuboring.`
                );
              }
            }
          });

          const lastUpdate = response.result[response.result.length - 1];
          getUpdates(lastUpdate.update_id + 1);
        } else {
          setTimeout(() => getUpdates(offset), 100);
        }
      } catch (error) {
        console.error('❌ Parse xato:', error.message);
        setTimeout(() => getUpdates(offset), 1000);
      }
    });
  }).on('error', (error) => {
    console.error('❌ Request xato:', error.message);
    setTimeout(() => getUpdates(offset), 3000);
  });
}

// Botni ishga tushirish
console.log('✅ Bot tayyor!');
console.log('⏳ Xabarlarni kutmoqda...\n');

getUpdates();

// Keep-alive (Replit uchun)
const http = require('http');
const server = http.createServer((req, res) => {
  res.writeHead(200);
  res.end('Bot ishlayapti! ✅');
});
server.listen(3000, () => {
  console.log('🌐 Web server: http://localhost:3000');
});
