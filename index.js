const { Client, GatewayIntentBits, PermissionsBitField } = require('discord.js');
require('dotenv').config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once('ready', () => {
  console.log(`Bot listo como ${client.user.tag}`);
});

// Comando: !rol @usuario NombreDelRol
client.on('messageCreate', async (message) => {
  if (message.author.bot) return;

  if (message.content.startsWith('!rol')) {
    if (!message.member.permissions.has(PermissionsBitField.Flags.ManageRoles)) {
      return message.reply('No tienes permisos para usar este comando.');
    }

    const args = message.content.split(' ');
    const miembro = message.mentions.members.first();
    const nombreRol = args.slice(2).join(' ');

    if (!miembro || !nombreRol) {
      return message.reply('Uso correcto: !rol @usuario NombreDelRol');
    }

    const rol = message.guild.roles.cache.find(r => r.name === nombreRol);

    if (!rol) {
      return message.reply('No encontré ese rol.');
    }

    try {
      await miembro.roles.add(rol);
      message.reply(`✅ Rol ${rol.name} asignado a ${miembro.user.tag}`);
    } catch (error) {
      console.error(error);
      message.reply('❌ Error al asignar el rol.');
    }
  }
});

client.login(process.env.TOKEN);