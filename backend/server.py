from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime, timezone
import asyncio
from contextlib import asynccontextmanager

from discord_bot import DiscordBotManager

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Discord Bot
bot_manager = None

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    global bot_manager
    discord_token = os.environ.get('DISCORD_BOT_TOKEN')
    if discord_token:
        bot_manager = DiscordBotManager(discord_token)
        asyncio.create_task(bot_manager.start())
        logging.info("Discord bot iniciado")
    else:
        logging.warning("DISCORD_BOT_TOKEN não configurado")
    
    yield
    
    # Shutdown
    if bot_manager:
        await bot_manager.stop()
    client.close()

app = FastAPI(lifespan=lifespan)
api_router = APIRouter(prefix="/api")

# Models
class BotStatus(BaseModel):
    status: str
    guilds: int
    users: int
    username: Optional[str] = None

class GuildInfo(BaseModel):
    id: str
    name: str
    member_count: int

class MusicQueue(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    guild_id: str
    query: str
    requester: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class Role(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    guild_id: str
    name: str
    color: str
    permissions: int

class VoiceChannel(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    guild_id: str
    name: str
    user_limit: int = 0

class VerificationConfig(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    guild_id: str
    enabled: bool = True
    verified_role_name: str = "Verificado"

class LogEntry(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    guild_id: str
    action: str
    user: str
    details: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

# Routes
@api_router.get("/")
async def root():
    return {"message": "Discord Bot API", "version": "1.0.0"}

@api_router.get("/bot/status", response_model=BotStatus)
async def get_bot_status():
    """Retorna status do bot Discord"""
    if not bot_manager:
        return BotStatus(status="offline", guilds=0, users=0)
    
    stats = bot_manager.get_bot_stats()
    return BotStatus(**stats)

@api_router.get("/guilds", response_model=List[Dict[str, Any]])
async def get_guilds():
    """Lista todos os servidores do bot"""
    if not bot_manager or not bot_manager.bot.is_ready():
        return []
    
    guilds = []
    for guild in bot_manager.bot.guilds:
        guilds.append({
            'id': str(guild.id),
            'name': guild.name,
            'member_count': guild.member_count,
            'icon': str(guild.icon) if guild.icon else None
        })
    return guilds

@api_router.get("/music/queue/{guild_id}")
async def get_music_queue(guild_id: str):
    """Retorna a queue de música de um servidor"""
    queue = await db.music_queue.find({'guild_id': guild_id}, {'_id': 0}).to_list(100)
    return queue

@api_router.post("/music/queue")
async def add_to_queue(query: str, guild_id: str, requester: str):
    """Adiciona música à queue"""
    music = MusicQueue(guild_id=guild_id, query=query, requester=requester)
    doc = music.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    await db.music_queue.insert_one(doc)
    return {"message": "Música adicionada", "id": music.id}

@api_router.get("/roles/{guild_id}")
async def get_roles(guild_id: str):
    """Lista cargos de um servidor"""
    if not bot_manager or not bot_manager.bot.is_ready():
        return []
    
    guild = bot_manager.bot.get_guild(int(guild_id))
    if not guild:
        raise HTTPException(status_code=404, detail="Servidor não encontrado")
    
    roles = []
    for role in guild.roles:
        if role.name != "@everyone":
            roles.append({
                'id': str(role.id),
                'name': role.name,
                'color': str(role.color),
                'position': role.position
            })
    return roles

@api_router.get("/voice/{guild_id}")
async def get_voice_channels(guild_id: str):
    """Lista canais de voz de um servidor"""
    if not bot_manager or not bot_manager.bot.is_ready():
        return []
    
    guild = bot_manager.bot.get_guild(int(guild_id))
    if not guild:
        raise HTTPException(status_code=404, detail="Servidor não encontrado")
    
    channels = []
    for channel in guild.voice_channels:
        channels.append({
            'id': str(channel.id),
            'name': channel.name,
            'user_limit': channel.user_limit,
            'members': len(channel.members)
        })
    return channels

@api_router.post("/logs")
async def create_log(log: LogEntry):
    """Cria um log de ação"""
    doc = log.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    await db.logs.insert_one(doc)
    return {"message": "Log criado", "id": log.id}

@api_router.get("/logs/{guild_id}")
async def get_logs(guild_id: str, limit: int = 50):
    """Retorna logs de um servidor"""
    logs = await db.logs.find({'guild_id': guild_id}, {'_id': 0}).sort('timestamp', -1).to_list(limit)
    return logs

@api_router.get("/verification/{guild_id}")
async def get_verification_config(guild_id: str):
    """Retorna configuração de verificação"""
    config = await db.verification.find_one({'guild_id': guild_id}, {'_id': 0})
    if not config:
        return {'guild_id': guild_id, 'enabled': False, 'verified_role_name': 'Verificado'}
    return config

@api_router.post("/verification")
async def update_verification_config(config: VerificationConfig):
    """Atualiza configuração de verificação"""
    doc = config.model_dump()
    await db.verification.update_one(
        {'guild_id': config.guild_id},
        {'$set': doc},
        upsert=True
    )
    return {"message": "Configuração atualizada"}

# Include router
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)
