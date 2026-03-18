const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once('ready', () => {
  console.log(`✅ Bot online como ${client.user.tag}`);

  setInterval(() => {
    const canal = client.channels.cache.get('1481764775003422791');
    if (canal) {
      canal.send('🔥 Mensagem automática do servidor!');
    }
  }, 60000); // 1 minuto (teste)
});

client.login(process.env.TOKEN);
