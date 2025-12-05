module.exports = {
    name: 'interactionCreate',
    run: async (interaction) => {
        if (!interaction.isChatInputCommand()) return;

        const command = interaction.client.commands.get(interaction.commandName);

        if (!command) {
            await interaction.reply({ content: 'This command does not exist!', flags: 64 });
            return;
        }

        try {
            await command.run(interaction);
        } catch (error) {
            interaction.client.logger.error('worng command!');
            console.error(error);
            
            const errorMessage = { content:  'this command have error !', flags: 64 };
            
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    },
}