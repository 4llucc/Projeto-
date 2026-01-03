# Discord Bot com Painel Web

Bot Discord completo com painel de gerenciamento web moderno.

## 🚀 Funcionalidades

### Bot Discord (discord.py)
- **🎵 Sistema de Música**: Tocar músicas do YouTube, pausar, pular, gerenciar queue
- **👥 Gerenciamento de Cargos**: Adicionar/remover cargos dos membros
- **📢 Canais de Voz**: Criar, deletar e gerenciar canais de voz
- **🔒 Sistema de Verificação**: Sistema automatizado de verificação de membros
- **📝 Logs**: Registro automático de todas as ações

### Painel Web (React)
- **Dashboard**: Visão geral do bot, estatísticas e servidores conectados
- **Gerenciador de Música**: Interface para controlar o player e queue
- **Gerenciador de Cargos**: Visualizar e gerenciar cargos do servidor
- **Gerenciador de Voz**: Criar e gerenciar canais de voz
- **Sistema de Verificação**: Configurar e gerenciar verificação
- **Logs**: Histórico completo de atividades

## ⚙️ Configuração

### 1. Discord Bot Token

1. Acesse o [Discord Developer Portal](https://discord.com/developers/applications)
2. Clique em "New Application" e dê um nome ao seu bot
3. Vá para a seção "Bot" e clique em "Add Bot"
4. Em "Token", clique em "Copy" para copiar o token
5. **Importante**: Ative os "Privileged Gateway Intents":
   - ✅ PRESENCE INTENT
   - ✅ SERVER MEMBERS INTENT
   - ✅ MESSAGE CONTENT INTENT

6. Vá para "OAuth2" > "URL Generator":
   - Selecione os escopos: `bot` e `applications.commands`
   - Selecione as permissões necessárias:
     - Manage Roles
     - Manage Channels
     - View Channels
     - Send Messages
     - Manage Messages
     - Connect
     - Speak
     - Use Voice Activity
   - Copie a URL gerada e abra no navegador para adicionar o bot ao seu servidor

7. Adicione o token no arquivo `/app/backend/.env`:
   ```
   DISCORD_BOT_TOKEN="seu_token_aqui"
   ```

8. Reinicie o backend:
   ```bash
   sudo supervisorctl restart backend
   ```

### 2. Comandos do Bot

Todos os comandos usam o prefixo `!`:

#### Música
- `!play [música ou URL]` - Toca uma música do YouTube
- `!pause` - Pausa a música atual
- `!resume` - Resume a música
- `!skip` - Pula a música atual
- `!queue` - Mostra a fila de músicas
- `!leave` - Bot sai do canal de voz

#### Cargos
- `!addrole @usuário @cargo` - Adiciona um cargo ao usuário
- `!removerole @usuário @cargo` - Remove um cargo do usuário
- `!listroles` - Lista todos os cargos do servidor

#### Canais de Voz
- `!createvoice [nome]` - Cria um novo canal de voz
- `!deletevoice [canal]` - Deleta um canal de voz

#### Verificação
- `!setupverify` - Configura o sistema de verificação (admin)
- `!verify` - Verifica o usuário

## 🎨 Design

O painel web utiliza um design moderno inspirado no Discord com:
- **Cores**: Discord Blurple (#5865F2), tons de cinza escuro
- **Efeito Glass**: Painéis com glassmorphism
- **Animações**: Transições suaves com Framer Motion
- **Fontes**: Manrope (headings) e IBM Plex Sans (body)
- **Responsivo**: Funciona em desktop, tablet e mobile

## 🔧 Tecnologias

### Backend
- FastAPI (Python)
- discord.py (Discord Bot)
- Motor (MongoDB async)
- yt-dlp (YouTube download)

### Frontend
- React 19
- React Router
- Axios
- Framer Motion
- Tailwind CSS
- Lucide Icons

### Banco de Dados
- MongoDB

## 📊 Estrutura do Projeto

```
/app
├── backend/
│   ├── server.py           # FastAPI server + API endpoints
│   ├── discord_bot.py      # Bot Discord e funcionalidades
│   ├── requirements.txt
│   └── .env               # DISCORD_BOT_TOKEN aqui
├── frontend/
│   ├── src/
│   │   ├── App.js
│   │   ├── components/
│   │   │   └── Layout.js  # Sidebar e navegação
│   │   └── pages/
│   │       ├── Dashboard.js
│   │       ├── Music.js
│   │       ├── Roles.js
│   │       ├── Voice.js
│   │       ├── Verification.js
│   │       └── Logs.js
│   └── package.json
└── README.md
```

## 🚦 Como Usar

1. **Configure o bot** seguindo as instruções acima
2. **Adicione o bot ao seu servidor Discord** usando a URL OAuth2
3. **Acesse o painel web** em `http://localhost:3000`
4. **Use os comandos no Discord** com o prefixo `!`

## 💡 Notas Importantes

- O bot precisa estar em um canal de voz para tocar música
- Permissões adequadas são necessárias para gerenciar cargos e canais
- O sistema de verificação cria automaticamente um cargo "Verificado"
- Todos os logs são armazenados no MongoDB

## 🐛 Troubleshooting

**Bot não conecta:**
- Verifique se o DISCORD_BOT_TOKEN está correto no `.env`
- Confirme que os intents privilegiados estão ativados no Developer Portal
- Reinicie o backend: `sudo supervisorctl restart backend`

**Música não toca:**
- Certifique-se que o bot está no canal de voz
- Verifique se o yt-dlp está instalado: `pip list | grep yt-dlp`

**Painel web não carrega dados:**
- Verifique se o backend está rodando: `sudo supervisorctl status`
- Teste a API: `curl http://localhost:8001/api/bot/status`

## 📝 Licença

MIT License
