const path = require('path');
const fs = require('fs');

const { REST, Routes } = require('discord.js');

module.exports = {
    run: async (client) => {
        client.commands = new Map();

        // ensure prefix commands map exists
        if (!client.pcmds) client.pcmds = new Map();

        const commandsFoldersPath = path.join(__dirname, '..', 'commands', 'slash');
        const commandsFolders = fs.readdirSync(commandsFoldersPath);
        for (const folder of commandsFolders) {
            const commandsPath = path.join(commandsFoldersPath, folder);
            const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

            
            for (const file of commandFiles) {
                const command = require(path.join(commandsPath, file));
    
                if (command.data && command.run) {
                    client.commands.set(command.data.name, command);
                }
            }
        }

        // Load message (prefix) commands from commands/messages
        const msgCommandsPath = path.join(__dirname, '..', 'commands', 'messages');
        if (fs.existsSync(msgCommandsPath)) {
            const msgFiles = fs.readdirSync(msgCommandsPath).filter(f => f.endsWith('.js'));
            for (const file of msgFiles) {
                const exported = require(path.join(msgCommandsPath, file));
                const entries = Array.isArray(exported) ? exported : [exported];
                for (const cmd of entries) {
                    if (cmd && cmd.name && typeof cmd.execute === 'function') {
                        client.pcmds.set(cmd.name.toLowerCase(), cmd);
                    }
                }
            }
        }

        client.logger.log(`Starting to register ${client.commands.size} commands`);

        try {
            const rest = new REST().setToken(client.config.token)
            const data = await rest.put(
                Routes.applicationCommands(client.config.clientId),
                {
                    body: [...client.commands.values()].map(command => command.data) 
                }
            )

            client.logger.success(`Successfully registered ${data.length} application commands`);
        } catch (error) {
            client.logger.error("Something went wrong while registering commands");
            console.error(error);
        }
    }
}