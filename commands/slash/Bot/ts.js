const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('teamspeak')
        .setDescription('Get team speak ip'),
        
    async run(interaction) {
        const embed = new EmbedBuilder()
            .setColor(0x1ABC9C)
            .setTitle('Team Speak IP')
            .addFields(
                { name: 'ts.sculkmc.ir', value: ' ' },
            )
            .setTimestamp()
            .setFooter({ text: "ip: play.sculkmc.ir" });
        await interaction.reply({ embeds: [embed] });
    }   
}