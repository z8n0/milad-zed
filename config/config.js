
require('dotenv/config');
module.exports = {
    token: process.env.TOKEN,
    clientId: process.env.CLIENT_ID,
    channelId: process.env.NOTIFICATION_CHANNEL_ID,
    aparatUsername: process.env.APARAT_USER,
    status: 'idle',
    // idle online
    statusText: "miantenance",
    prefix: '!',

}