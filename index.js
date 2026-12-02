const { Client, GatewayIntentBits, REST, Routes, SlashCommandBuilder } = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

const commands = [
  new SlashCommandBuilder()
    .setName('ping')
    .setDescription('ทดสอบบอท TER­SHOP TICKET')
].map(command => command.toJSON());

client.once('ready', () => {
  console.log(`${client.user.tag} is online!`);
});

client.login(process.env.DISCORD_TOKEN);
