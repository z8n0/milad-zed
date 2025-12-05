require('dotenv').config();

const {Client, GatewayIntentBits, Collection, } = require('discord.js');
const { Aparat } = require('aparat.js');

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

// Use 'clientReady' to avoid deprecation warning in newer discord.js versions
client.once('ready', (client) => {
    client.logger.success(`Logged in as ${client.user.tag}`);

    // Set bot presence (status + activity). Ensure activity name is a string.
   
       client.user.setPresence({
        status: client.config.status,
        activities: [{
            name: client.config.statusText,
            type: 0 
       }]
    });  
 });
    
const aparat = new Aparat();


let liveStreams = [];


aparat.events.on('live_start', async (streamer) => {
    console.log(`🎥 ${streamer.username} آنلاین شد!`);
    
    
    if (liveStreams.includes(streamer.username)) return;
    liveStreams.push(streamer.username);
    
    
    await sendNotification(streamer);
    
    
    aparat.events.stopStreamCheck(streamer.username);
});


aparat.events.on('live_end', (username) => {
    console.log(`⏹️ استریم ${username} پایان یافت`);
    
    
    liveStreams = liveStreams.filter(u => u !== username);
    
    
    setTimeout(() => {
        aparat.events.startStreamCheck(username);
    }, 30000);
});


async function sendNotification(streamer) {
    try {
        const channel = await client.channels.fetch(channel_ID );
        
        const embed = new EmbedBuilder()
            .setColor('#00FF00')
            .setTitle(`🎥 ${streamer.username} در حال استریم است!`)
            .setURL(streamer.url)
            .setDescription(streamer.title || 'بدون عنوان')
            .addFields(
                { name: '👤 کاربر', value: streamer.username, inline: true },
                { name: '👥 بینندگان', value: streamer.viewers?.toString() || '0', inline: true }
            )
            .setTimestamp()
            .setFooter({ text: 'آپارات استریم' });
        
        await channel.send({
            content: `@everyone **${streamer.username}** آنلاین شد! 🎬`,
            embeds: [embed]
        });
        
        console.log(`✅ نوتیفیکیشن ارسال شد برای ${streamer.username}`);
        
    } catch (error) {
        console.error('خطا در ارسال نوتیفیکیشن:', error);
    }
}
