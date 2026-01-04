const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('website')
        .setDescription('Get website link'),
        
    async run(interaction) {
        const embed = new EmbedBuilder()
            .setColor(0x1ABC9C)
            .setTitle('Official Website')
            .addFields(
                { name: 'https://www.sculkmc.ir/', value: ' ' },
            )
            .setTimestamp()
            .setFooter({ text: "ip: play.sculkmc.ir" });
        await interaction.reply({ embeds: [embed] });
    }   
}