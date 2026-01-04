const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('info')
        .setDescription('Get information about the server'), 
    
    async run(interaction) {
        const embed = new EmbedBuilder()
            .setColor(0x1ABC9C)
            .setTitle('About the server')
            .addFields(
                { name: ' ', value: ' ' },
            )
            
            .setTimestamp()
            .setFooter({ text: "ip: play.sculkmc.ir" });
        await interaction.reply({ embeds: [embed] });
    }

    
    
    
    
    
    }