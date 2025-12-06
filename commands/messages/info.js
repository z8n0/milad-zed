const { EmbedBuilder } = require('discord.js');

module.exports = [
    {
        name: 'help',
        prefixOnly: true,
        execute: async (message, args) => {
            const embed = new EmbedBuilder()
                .setColor('#57F287')
                .setTitle('help command')
                .setDescription(' لیست کامند های موجود:')
                .addFields(
                    { name: '!info', value: 'میتونید در مورد من توضیحات ببنید' },
                    { name: '!donate', value: 'میتونید از من حمایت کنید' },
                    { name: '!aparat', value: 'لینک آپارات من' },
                    { name: '!telegram', value: 'لینک تلگرام من' }
                )
                .setTimestamp();

            await message.reply({ embeds: [embed] });
        }
    },
    {
        name: "info",
        prefixOnly: true,
        execute: async (message, args) => {
            const embed = new EmbedBuilder()
                .setColor('#1ABC9C')
                .setTitle("درباره من")
                .addFields({    name: 'اسم:', value: 'میلاد زارع' })
                .addFields({    name: "سن:", value: '۲۵' })
                .addFields({    name: "ملقب به:", value: 'عمو میلاد' })
                .setTimestamp();

            await message.reply({ embeds: [embed] });
        }
    },
    {
        name: "donate",
        prefixOnly: true,
        execute: async (message, args) => {
            const embed = new EmbedBuilder()
                .setColor('#1ABC9C')
                .setTitle('درگاه حمایت از من')
                .addFields({ name: 'لینک دونیت :', value: 'https://donito.me/miladzed' })
                .setTimestamp();

            await message.reply({ embeds: [embed] });
        }
    },
    {
        name: 'aparat',
        prefixOnly: true,
        execute: async (message, args) => {
            const embed = new EmbedBuilder()
                .setColor('#992D22')
                .setTitle('لینک آپارات من')
                .addFields({ name: 'لینک آپارات :', value: 'https://www.aparat.com/MiladZed010/live' })
                .setTimestamp();

            await message.reply({ embeds: [embed] });
        }
    },
    {
        name: 'telegram',
        prefixOnly: true,
        execute: async (message, args) => {
            const embed = new EmbedBuilder()
                .setColor('#9B59B6')
                .setTitle('لینک تلگرام من')
                .addFields(
                    { name: 'لینک کانال  :', value: 'https://t.me/MiladZed_Official' },
                    { name: 'لینک گروه :', value: 'https://t.me/ZedFamily_Gp' }
                )
                .setTimestamp();

            await message.reply({ embeds: [embed] });
        }
    }
];