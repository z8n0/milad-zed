# MiladZed Bot

A custom Discord bot built for the **MiladZed streaming community**.

## ✨ Features

- Modular command and event handling
- Slash command support
- Custom bot status management
- Minecraft server status integration
- Automatic player count updates
- Configurable bot settings
- Built-in logging and error handling

## 🛠️ Tech Stack

- [Node.js](https://nodejs.org/)
- [Discord.js v14](https://discord.js.org/)
- [Axios](https://axios-http.com/)
- [Dotenv](https://www.npmjs.com/package/dotenv)

## 📦 Installation

**1. Clone the repository**

```bash
git clone https://github.com/z8n0/milad-zed.git
cd milad-zed
```

**2. Install dependencies**

```bash
npm install
```

**3. Configure environment variables**

Create a `.env` file in the root directory:

```env
TOKEN=your_discord_bot_token
CLIENT_ID=your_discord_client_id
STATUS=idle
STATUS_TEXT=maintance
PREFIX=!
SERVER_IP=play.sculkmc.ir
```

**4. Start the bot**

```bash
node index.js
```

## 📁 Project Structure

```text
milad-zed/
├── commands/
│   └── slash/
├── config/
├── events/
├── functions/
├── handlers/
├── .env
├── .envexample
├── index.js
└── package.json
```

## ⚙️ Configuration

| Variable | Description |
|---|---|
| `TOKEN` | Discord bot token |
| `CLIENT_ID` | Discord application ID |
| `STATUS` | Bot status |
| `STATUS_TEXT` | Custom status text |
| `PREFIX` | Command prefix |
| `SERVER_IP` | Minecraft server address |

## 📡 Minecraft Server Status

The bot uses [mcstatus.io](https://api.mcsrvstat.us/) to retrieve Minecraft server information and automatically updates its Discord activity every 2 minutes.

## 📄 License

No license has been specified yet.

---

<p align="center">
  Made with ❤️ for the MiladZed community.
</p>
