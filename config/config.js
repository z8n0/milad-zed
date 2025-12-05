
require('dotenv/config');
module.exports = {
    token: process.env.TOKEN,
    clientId: process.env.CLIENT_ID,
    Notification: process.env.NOTIFICATION_CHANNEL_ID,
    aparatuser: process.env.APARAT_USER,
    timecheck: process.env.CHECK_INTERVAL,
    status: 'idle',
    // idle online
    statusText: 'با من همراه باشید!',
    prefix: '!'
}