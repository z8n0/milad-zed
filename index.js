require('dotenv').config({ quiet: true });

const { Client, GatewayIntentBits, Collection ,ActivityType } = require('discord.js');

const fs = require('fs');
const path = require("path");


const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

// ====== CONFIGS ======
client.config = require('./config/config.js');
client.logger = require('./functions/logger.js');
client.pcmds = new Collection();



// ====== HANDLERS ======
const handlersPath = path.join(__dirname, 'handlers');
const handlerFiles = fs.readdirSync(handlersPath).filter(file => file.endsWith('.js'));

handlerFiles.forEach(async (handler) => {
    const moduleFile = require(path.join(handlersPath, handler));
    if (moduleFile.run) {
        await moduleFile.run(client);
    }
});

// ====== LOGIN ======
client.login(client.config.token);

process.on("unhandledRejection", (reason, p) => {
    console.error(reason, p);
});
process.on("uncaughtException", (err, origin) => {
    console.error(err, origin);
});




// ====== BOT READY ======
client.once('ready', () => {
    console.log(`Logged in as ${client.user.tag}`);


    updateStatus();                 // بار اول
  setInterval(updateStatus, 120000); // هر ۲ دقیقه

});


// ====== CUSTOM STATUS ======

const ip = client.config.serverIP;

async function updateStatus() {
  try {
    const res = await fetch(`https://api.mcsrvstat.us/3/${ip}`);
    const data = await res.json();

    if (!data.online) {
      client.user.setActivity("Server Offline ❌", {
        type: ActivityType.Streaming,
        url: 'https://www.twitch.tv/sculkmc'
      });
      return;
    }

    const online = data.players?.online || 0;
    

    client.user.setActivity(
      `${online} Players `,
      { type: ActivityType.Streaming, url: 'https://www.twitch.tv/sculkmc' }
    );

  } catch (err) {
    console.error("Error updating status:", err);
  }
}

