const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('ping the bot'),
    
    async run(interaction) {
        const start = Date.now();
        
      
        const responseTime = Date.now() - start;
        
       
        const embed = new EmbedBuilder()
            .setColor(0x0099FF)
            .setTitle('responseTime')
            .addFields(
                
                { name: 'Response Time', value: `${responseTime}ms`, inline: true },
                { name: 'Ping', value: `${interaction.client.ws.ping}ms`, inline: true }
            )
            .setTimestamp();
        
        await interaction.reply({ embeds: [embed] });
    }
};