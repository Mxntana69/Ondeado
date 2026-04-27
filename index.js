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

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;

  const args = message.content.split(' ');
  const comando = args[0];

  // 🔹 DAR ROL (!r)
  if (comando === '!r') {
    if (!message.member.permissions.has(PermissionsBitField.Flags.ManageRoles)) {
      return message.reply('No tienes permisos.');
    }

    const miembro = message.mentions.members.first();
    const nombreRol = args.slice(2).join(' ');

    if (!miembro || !nombreRol) {
      return message.reply('Uso: !r @usuario NombreDelRol');
    }

    const rol = message.guild.roles.cache.find(r => r.name === nombreRol);
    if (!rol) return message.reply('Rol no encontrado.');

    try {
      await miembro.roles.add(rol);
      message.reply(`✅ Rol ${rol.name} asignado`);
    } catch {
      message.reply('❌ Error al asignar rol');
    }
  }

  // 🔹 QUITAR ROL (!rr)
  if (comando === '!rr') {
    if (!message.member.permissions.has(PermissionsBitField.Flags.ManageRoles)) {
      return message.reply('No tienes permisos.');
    }

    const miembro = message.mentions.members.first();
    const nombreRol = args.slice(2).join(' ');

    if (!miembro || !nombreRol) {
      return message.reply('Uso: !rr @usuario NombreDelRol');
    }

    const rol = message.guild.roles.cache.find(r => r.name === nombreRol);
    if (!rol) return message.reply('Rol no encontrado.');

    try {
      await miembro.roles.remove(rol);
      message.reply(`✅ Rol ${rol.name} removido`);
    } catch {
      message.reply('❌ Error al quitar rol');
    }
  }

  // 🔹 CAMBIAR NOMBRE (!n)
  if (comando === '!n') {
    if (!message.member.permissions.has(PermissionsBitField.Flags.ManageNicknames)) {
      return message.reply('No tienes permisos.');
    }

    const miembro = message.mentions.members.first();
    const nuevoNombre = args.slice(2).join(' ');

    if (!miembro || !nuevoNombre) {
      return message.reply('Uso: !n @usuario NuevoNombre');
    }

    try {
      await miembro.setNickname(nuevoNombre);
      message.reply(`✅ Nombre cambiado a ${nuevoNombre}`);
    } catch {
      message.reply('❌ Error al cambiar nombre');
    }
  }

  // 🔹 RESET NOMBRE (!rn)
  if (comando === '!rn') {
    if (!message.member.permissions.has(PermissionsBitField.Flags.ManageNicknames)) {
      return message.reply('No tienes permisos.');
    }

    const miembro = message.mentions.members.first();

    if (!miembro) {
      return message.reply('Uso: !rn @usuario');
    }

    try {
      await miembro.setNickname(null);
      message.reply(`✅ Nombre restablecido`);
    } catch {
      message.reply('❌ Error al resetear nombre');
    }
  }
});

client.login(process.env.TOKEN);
