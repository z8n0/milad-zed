
require('dotenv/config');
module.exports = {
    token: process.env.TOKEN,
    clientId: process.env.CLIENT_ID,
    status: process.env.STATUS,
    statusText: process.env.STATUS_TEXT,
    prefix: process.env.PREFIX ,
    serverIP: process.env.SERVER_IP

}