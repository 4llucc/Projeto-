import discord
from discord.ext import commands
import os
import asyncio
from typing import Optional, Dict, List
import logging

logger = logging.getLogger(__name__)

intents = discord.Intents.default()
intents.message_content = True
intents.guilds = True
intents.members = True
intents.voice_states = True

class MusicBot(commands.Cog):
    def __init__(self, bot):
        self.bot = bot
        self.queues = {}  # guild_id: [songs]
        self.now_playing = {}  # guild_id: song_info

    @commands.command(name='play')
    async def play(self, ctx, *, query: str):
        """Toca música do YouTube"""
        if not ctx.author.voice:
            await ctx.send("Você precisa estar em um canal de voz!")
            return

        channel = ctx.author.voice.channel
        voice_client = ctx.voice_client

        if not voice_client:
            voice_client = await channel.connect()
        
        guild_id = str(ctx.guild.id)
        if guild_id not in self.queues:
            self.queues[guild_id] = []
        
        self.queues[guild_id].append({
            'query': query,
            'requester': ctx.author.name
        })
        
        await ctx.send(f"✅ Adicionado à queue: {query}")

    @commands.command(name='pause')
    async def pause(self, ctx):
        """Pausa a música atual"""
        if ctx.voice_client and ctx.voice_client.is_playing():
            ctx.voice_client.pause()
            await ctx.send("⏸️ Música pausada")
        else:
            await ctx.send("Nenhuma música tocando")

    @commands.command(name='resume')
    async def resume(self, ctx):
        """Resume a música"""
        if ctx.voice_client and ctx.voice_client.is_paused():
            ctx.voice_client.resume()
            await ctx.send("▶️ Música retomada")

    @commands.command(name='skip')
    async def skip(self, ctx):
        """Pula a música atual"""
        if ctx.voice_client:
            ctx.voice_client.stop()
            await ctx.send("⏭️ Música pulada")

    @commands.command(name='queue')
    async def show_queue(self, ctx):
        """Mostra a queue de músicas"""
        guild_id = str(ctx.guild.id)
        if guild_id in self.queues and self.queues[guild_id]:
            queue_text = "\n".join([f"{i+1}. {song['query']} (por {song['requester']})" 
                                     for i, song in enumerate(self.queues[guild_id])])
            await ctx.send(f"🎵 **Queue:**\n{queue_text}")
        else:
            await ctx.send("Queue vazia")

    @commands.command(name='leave')
    async def leave(self, ctx):
        """Sai do canal de voz"""
        if ctx.voice_client:
            await ctx.voice_client.disconnect()
            await ctx.send("👋 Saí do canal")

class RoleManager(commands.Cog):
    def __init__(self, bot):
        self.bot = bot

    @commands.command(name='addrole')
    @commands.has_permissions(manage_roles=True)
    async def add_role(self, ctx, member: discord.Member, role: discord.Role):
        """Adiciona um cargo a um membro"""
        await member.add_roles(role)
        await ctx.send(f"✅ Cargo {role.name} adicionado a {member.name}")

    @commands.command(name='removerole')
    @commands.has_permissions(manage_roles=True)
    async def remove_role(self, ctx, member: discord.Member, role: discord.Role):
        """Remove um cargo de um membro"""
        await member.remove_roles(role)
        await ctx.send(f"✅ Cargo {role.name} removido de {member.name}")

    @commands.command(name='listroles')
    async def list_roles(self, ctx):
        """Lista todos os cargos do servidor"""
        roles = [role.name for role in ctx.guild.roles if role.name != "@everyone"]
        await ctx.send(f"📋 **Cargos:** {', '.join(roles)}")

class VoiceManager(commands.Cog):
    def __init__(self, bot):
        self.bot = bot

    @commands.command(name='createvoice')
    @commands.has_permissions(manage_channels=True)
    async def create_voice(self, ctx, *, name: str):
        """Cria um novo canal de voz"""
        guild = ctx.guild
        await guild.create_voice_channel(name)
        await ctx.send(f"✅ Canal de voz '{name}' criado")

    @commands.command(name='deletevoice')
    @commands.has_permissions(manage_channels=True)
    async def delete_voice(self, ctx, channel: discord.VoiceChannel):
        """Deleta um canal de voz"""
        await channel.delete()
        await ctx.send(f"✅ Canal '{channel.name}' deletado")

    @commands.Cog.listener()
    async def on_voice_state_update(self, member, before, after):
        """Detecta mudanças em canais de voz"""
        if before.channel != after.channel:
            if after.channel:
                logger.info(f"{member.name} entrou em {after.channel.name}")
            if before.channel:
                logger.info(f"{member.name} saiu de {before.channel.name}")

class VerificationSystem(commands.Cog):
    def __init__(self, bot):
        self.bot = bot
        self.verified_role_name = "Verificado"

    @commands.command(name='setupverify')
    @commands.has_permissions(administrator=True)
    async def setup_verify(self, ctx):
        """Configura o sistema de verificação"""
        guild = ctx.guild
        
        # Cria role de verificado se não existir
        verified_role = discord.utils.get(guild.roles, name=self.verified_role_name)
        if not verified_role:
            verified_role = await guild.create_role(name=self.verified_role_name, color=discord.Color.green())
        
        await ctx.send(f"✅ Sistema de verificação configurado! Use !verify para verificar")

    @commands.command(name='verify')
    async def verify(self, ctx):
        """Verifica o usuário"""
        guild = ctx.guild
        member = ctx.author
        
        verified_role = discord.utils.get(guild.roles, name=self.verified_role_name)
        if not verified_role:
            await ctx.send("Sistema de verificação não configurado. Use !setupverify")
            return
        
        if verified_role in member.roles:
            await ctx.send("Você já está verificado!")
        else:
            await member.add_roles(verified_role)
            await ctx.send(f"✅ {member.mention} foi verificado com sucesso!")

class DiscordBotManager:
    def __init__(self, token: Optional[str] = None):
        self.token = token or os.environ.get('DISCORD_BOT_TOKEN')
        self.bot = commands.Bot(command_prefix='!', intents=intents)
        self.setup_cogs()
        self.setup_events()
        
    def setup_cogs(self):
        """Adiciona todas as funcionalidades ao bot"""
        asyncio.create_task(self.bot.add_cog(MusicBot(self.bot)))
        asyncio.create_task(self.bot.add_cog(RoleManager(self.bot)))
        asyncio.create_task(self.bot.add_cog(VoiceManager(self.bot)))
        asyncio.create_task(self.bot.add_cog(VerificationSystem(self.bot)))

    def setup_events(self):
        @self.bot.event
        async def on_ready():
            logger.info(f'Bot conectado como {self.bot.user}')
            logger.info(f'Conectado a {len(self.bot.guilds)} servidores')

        @self.bot.event
        async def on_command_error(ctx, error):
            if isinstance(error, commands.MissingPermissions):
                await ctx.send("❌ Você não tem permissão para usar este comando")
            elif isinstance(error, commands.MissingRequiredArgument):
                await ctx.send("❌ Argumentos faltando")
            else:
                logger.error(f"Erro: {error}")
                await ctx.send(f"❌ Erro: {str(error)}")

    async def start(self):
        """Inicia o bot"""
        if not self.token:
            logger.error("DISCORD_BOT_TOKEN não configurado")
            return
        try:
            await self.bot.start(self.token)
        except Exception as e:
            logger.error(f"Erro ao iniciar bot: {e}")

    async def stop(self):
        """Para o bot"""
        await self.bot.close()

    def get_bot_stats(self):
        """Retorna estatísticas do bot"""
        if not self.bot.is_ready():
            return {
                'status': 'offline',
                'guilds': 0,
                'users': 0
            }
        
        return {
            'status': 'online',
            'guilds': len(self.bot.guilds),
            'users': sum(guild.member_count for guild in self.bot.guilds),
            'username': str(self.bot.user)
        }
