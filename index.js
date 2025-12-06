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
channel_ID = process.env.NOTIFICATION_CHANNEL_ID;

client.config = require('./config/config.js')
client.logger = require('./functions/logger.js');


client.pcmds = new Collection()


const handlersPath = path.join(__dirname, 'handlers');
const hanlderFiles = fs.readdirSync(handlersPath).filter(file => file.endsWith('.js'));

hanlderFiles.forEach(async (handler) => {
    const moduleFile = require(path.join(handlersPath, handler));
    if (moduleFile.run) {
        await moduleFile.run(client);
    }
});

client.login(client.config.token);

process.on("unhandledRejection", (reason, p) => {
    console.error(reason, p);
});
process.on("uncaughtException", (err, origin) => {
    console.error(err, origin);
});


client.once('clientReady', (client) => {
    client.logger.success(`Logged in as ${client.user.tag}`);

    

    client.user.setPresence({
        status: client.config.status,
        activities: [{
            name: client.config.statusText,
            type: 0
        }]
    });
});



const aparat = new Aparat();
const username = client.config.aparatUsername;
const CHANNEL_ID = client.config.channelId; 
async function checkLive() {
    try {
     
        aparat.events.startStreamCheck(username);

        aparat.events.once("live_start", async (stream) => {
            console.log("✅ LIVE STARTED!");
            console.log("Stream URL:", stream.url);

          
            const embed = new EmbedBuilder()
                .setTitle("🔴 LIVE ON AIR! ")
                .setDescription("عمو میلاد اومده لایوووو")
                .addFields(
                    { name: "عنوان لایو:", value: stream.title || "بدون عنوان" },
                    { name: "تعداد بازدید:", value: `${stream.viewers || "نامشخص"}` }
                )
                .setURL(stream.url)
                .setImage("https://static.cdn.asset.aparat.com/profile-cover/2094741-2858.jpg")
                .setColor("#ff0000")
                .setTimestamp()
                .setFooter({ text: "آپارات Live Alert" });

           
            const channel = client.channels.cache.get(CHANNEL_ID);
            if (channel) {
                channel.send({
                    content: "@everyone",
                    embeds: [embed]
                });
            }

          
            aparat.events.stopStreamCheck(username);
        });

        aparat.events.once("live_end", (stream) => {
            console.log("⛔ LIVE ENDED");
            aparat.events.stopStreamCheck(username);
        });

    } catch (err) {
        console.error("خطا در چک لایو:", err);
    }
}

checkLive();


