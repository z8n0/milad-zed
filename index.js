require('dotenv').config({ quiet: true });

const { Client, GatewayIntentBits, Collection, } = require('discord.js');
const { Aparat } = require('aparat.js');
const aparat = new Aparat();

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
client.once('clientReady', (client) => {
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

