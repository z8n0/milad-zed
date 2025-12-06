const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("clearcache")
        .setDescription("Clears all bot caches and Collections (only bot administrators)"),

    async run(interaction) {
        await interaction.deferReply({ ephemeral: true });

        
        await interaction.client.application.fetch();
        const owner = interaction.client.application.owner;
        if (interaction.user.id !== owner.id) return interaction.editReply(`❌ You do not have permission to use this command.`);

        try {
            const client = interaction.client;

            if (client.commands && client.commands instanceof Map) client.commands.clear();
            if (client.prefixCommands && client.prefixCommands instanceof Map) client.prefixCommands.clear();
            if (client.aliases && client.aliases instanceof Map) client.aliases.clear();

            client.guilds.cache.forEach(guild => {
                if (guild.members && guild.members.cache) guild.members.cache.clear();
                if (guild.roles && guild.roles.cache) guild.roles.cache.clear();
                if (guild.channels && guild.channels.cache) guild.channels.cache.clear();
            });


            client.channels.cache.forEach(channel => {
                if (channel.messages && channel.messages.cache) channel.messages.cache.clear();
            });


            const embed = new EmbedBuilder()
                .setTitle("🧹 Cache Cleared!")
                .setDescription("All bot collections and caches have been successfully cleared.")
                .setColor("Green")
                .setFooter({ text: `Requested by ${interaction.user.tag}`, iconURL: interaction.user.displayAvatarURL() })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error("Error clearing cache:", error);
            await interaction.editReply("An error occurred while clearing caches.");
        }
    }
};
