import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Radio, Users, Plus } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Voice = () => {
  const [guilds, setGuilds] = useState([]);
  const [selectedGuild, setSelectedGuild] = useState(null);
  const [channels, setChannels] = useState([]);

  useEffect(() => {
    fetchGuilds();
  }, []);

  useEffect(() => {
    if (selectedGuild) {
      fetchVoiceChannels(selectedGuild);
    }
  }, [selectedGuild]);

  const fetchGuilds = async () => {
    try {
      const response = await axios.get(`${API}/guilds`);
      setGuilds(response.data);
      if (response.data.length > 0) {
        setSelectedGuild(response.data[0].id);
      }
    } catch (error) {
      console.error('Erro ao buscar servidores:', error);
    }
  };

  const fetchVoiceChannels = async (guildId) => {
    try {
      const response = await axios.get(`${API}/voice/${guildId}`);
      setChannels(response.data);
    } catch (error) {
      console.error('Erro ao buscar canais:', error);
    }
  };

  return (
    <div className="space-y-8" data-testid="voice-page">
      <div>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-2" data-testid="voice-title">
          Canais de Voz
        </h1>
        <p className="text-slate-400" data-testid="voice-subtitle">
          Gerencie os canais de voz do seu servidor
        </p>
      </div>

      {/* Server Selection */}
      <div className="glass-panel p-6" data-testid="server-selection">
        <label className="text-sm text-slate-400 mb-2 block">Selecione o Servidor</label>
        <select
          value={selectedGuild || ''}
          onChange={(e) => setSelectedGuild(e.target.value)}
          className="w-full bg-slate-950/50 border border-slate-800 focus:border-discord-blurple focus:ring-1 focus:ring-discord-blurple rounded-lg px-4 py-3 text-slate-200 outline-none transition-all"
          data-testid="guild-select"
        >
          {guilds.map((guild) => (
            <option key={guild.id} value={guild.id}>
              {guild.name}
            </option>
          ))}
        </select>
      </div>

      {/* Voice Channels */}
      <div className="glass-panel p-6" data-testid="channels-section">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-white" data-testid="channels-title">
            Canais de Voz ({channels.length})
          </h2>
          <button
            className="bg-discord-blurple hover:bg-discord-blurple-hover text-white font-semibold py-2 px-4 rounded-full transition-all duration-200 flex items-center gap-2"
            data-testid="create-channel-btn"
          >
            <Plus size={20} />
            Criar Canal
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4" data-testid="channels-grid">
          {channels.length === 0 ? (
            <div className="col-span-full text-center py-8" data-testid="no-channels-message">
              <Radio size={48} className="mx-auto text-slate-600 mb-3" />
              <p className="text-slate-400">Nenhum canal de voz encontrado</p>
              <p className="text-sm text-slate-500 mt-2">Configure o bot no servidor Discord</p>
            </div>
          ) : (
            channels.map((channel, index) => (
              <motion.div
                key={channel.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-slate-800/50 rounded-xl p-5 hover:bg-slate-700/50 transition-all cursor-pointer border border-white/5 group"
                data-testid={`channel-card-${index}`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-discord-blurple/20 rounded-lg group-hover:bg-discord-blurple/30 transition-colors">
                      <Radio size={24} className="text-discord-blurple" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white" data-testid={`channel-name-${index}`}>
                        {channel.name}
                      </h3>
                      <p className="text-sm text-slate-400" data-testid={`channel-members-${index}`}>
                        {channel.members} membros
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users size={20} className="text-slate-400" />
                    <span className="text-slate-400" data-testid={`channel-limit-${index}`}>
                      {channel.user_limit === 0 ? '∞' : channel.user_limit}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    className="flex-1 bg-white/5 hover:bg-white/10 text-white text-sm py-2 px-3 rounded-lg transition-all"
                    data-testid={`channel-edit-btn-${index}`}
                  >
                    Editar
                  </button>
                  <button
                    className="flex-1 bg-accent-red/10 hover:bg-accent-red/20 text-accent-red text-sm py-2 px-3 rounded-lg transition-all"
                    data-testid={`channel-delete-btn-${index}`}
                  >
                    Deletar
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>

      {/* Voice Commands */}
      <div className="glass-panel p-6" data-testid="voice-commands-section">
        <h2 className="text-xl font-semibold text-white mb-4" data-testid="commands-title">
          Comandos Disponíveis
        </h2>
        <div className="space-y-3" data-testid="commands-list">
          <div className="bg-slate-800/50 rounded-lg p-4 border border-white/5" data-testid="command-createvoice">
            <code className="text-accent-cyan font-mono">!createvoice [nome]</code>
            <p className="text-sm text-slate-400 mt-1">Cria um novo canal de voz</p>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-4 border border-white/5" data-testid="command-deletevoice">
            <code className="text-accent-cyan font-mono">!deletevoice [canal]</code>
            <p className="text-sm text-slate-400 mt-1">Deleta um canal de voz</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Voice;
