const mineflayer = require('mineflayer');

const bot = mineflayer.createBot({
  host: 'kluma12-y3Ew.aternos.me', 
  port: 28071,                     
  username: 'kluma_server_bot'     
});

bot.on('spawn', () => {
  console.log('البوت متصل وجاهز!');
});

// 1. العودة للحياة تلقائياً
bot.on('death', () => {
  console.log('مات البوت، يتم الآن عمل Respawn...');
  bot.respawn();
});

// 2. حركة بسيطة كل دقيقة لمنع طرد Aternos (بدون قفز مزعج)
setInterval(() => {
  if (bot.entity) {
    const yaw = bot.entity.yaw + 0.5;
    bot.look(yaw, 0); // يلتفت الرأس فقط
  }
}, 60000);

bot.on('chat', (username, message) => {
  if (username === bot.username) return;
  bot.chat(`${username} قال: ${message}`);
});

bot.on('error', (err) => console.log('خطأ:', err));
bot.on('kicked', (reason) => console.log('طرد بسبب:', reason));