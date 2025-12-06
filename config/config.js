
require('dotenv/config');
module.exports = {
    token: process.env.TOKEN,
    clientId: process.env.CLIENT_ID,
    channelId: process.env.NOTIFICATION_CHANNEL_ID,
    aparatUsername: process.env.APARAT_USER,
    status: process.env.STATUS,
    // idle online
    statusText: process.env.STATUS_TEXT,
    prefix: process.env.PREFIX ,

}