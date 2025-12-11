require('dotenv').config({ quiet: true });

const { Client, GatewayIntentBits, Collection, EmbedBuilder } = require('discord.js');
const { Aparat } = require("aparat.js");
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

const channel_ID = process.env.NOTIFICATION_CHANNEL_ID;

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

// ====== APARAT SETUP ======
const aparat = new Aparat();
const username = client.config.aparatUsername;
const CHANNEL_ID = client.config.channelId;

let isLive = false; 

// ====== CHECK LIVE FUNCTION ======
async function checkLive() {
    console.log("🔍 در حال چک کردن لایو...");

    try {
        aparat.events.startStreamCheck(username);

        aparat.events.once("live_start", async (stream) => {

            if (isLive) return; 
            isLive = true;

            if (!stream) stream = {};
            if (!stream.url) stream.url = "https://aparat.com";
            if (!stream.cover) stream.cover = "https://static.cdn.asset.aparat.com/profile-cover/2094741-2858.jpg";

            const embed = new EmbedBuilder()
                .setTitle("🔴 LIVE ON AIR!")
                .setDescription("عمو میلاد اومده لایوووو 😍🔥")
                .addFields(
                    { name: "عنوان لایو:", value: stream.title || "بدون عنوان" },
                    { name: "تعداد بازدید:", value: `${stream.viewers || "نامشخص"}` }
                )
                .setURL(stream.url)
                .setImage(stream.cover)
                .setColor("#ff0000")
                .setTimestamp()
                .setFooter({ text: "آپارات Live Alert" });

            const channel = client.channels.cache.get(CHANNEL_ID);
            if (channel) {
                await channel.send({
                    content: "@everyone 🔴 لایو شروع شد!",
                    embeds: [embed]
                });
            }

            aparat.events.stopStreamCheck(username);
        });

        aparat.events.once("live_end", () => {
            console.log("⛔ لایو تمام شد");
            isLive = false;
            aparat.events.stopStreamCheck(username);
        });

    } catch (err) {
        console.error("❌ خطا در چک لایو:", err);
    }
}


// ====== BOT READY ======
client.once('ready', () => {
    console.log(`Logged in as ${client.user.tag}`);

    client.user.setPresence({
        status: client.config.status,
        activities: [{
            name: client.config.statusText,
            type: 0
        }]
    });

    
    setInterval(() => {
        checkLive();
     
    }, 300000);

    
    checkLive();
});

