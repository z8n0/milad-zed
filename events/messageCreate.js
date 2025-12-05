module.exports = {
    name: "messageCreate",
    run: async (message) => {
        if (message.author.bot) return;

        const { client } = message;
        const prefix = client.config.prefix;
        let content = message.content.trim();

        let args, commandName;

        const hasPrefix = content.startsWith(prefix);
        if (hasPrefix) {
            content = content.slice(prefix.length).trim();
        }

        args = content.split(/ +/);
        commandName = args.shift().toLowerCase();

        const command = client.pcmds.get(commandName);
        if (!command) return;

        if (command.prefixOnly && !hasPrefix) return;

        try {
            await command.execute(message, args);
            client.logger.success(`Executed command: ${commandName}`);
        } catch (error) {
            client.logger.error(`Error executing command ${commandName}:`, error);
        }
    }
}