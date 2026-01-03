import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Play, Pause, SkipForward, Music as MusicIcon, Plus } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Music = () => {
  const [guilds, setGuilds] = useState([]);
  const [selectedGuild, setSelectedGuild] = useState(null);
  const [queue, setQueue] = useState([]);
  const [newSong, setNewSong] = useState('');

  useEffect(() => {
    fetchGuilds();
  }, []);

  useEffect(() => {
    if (selectedGuild) {
      fetchQueue(selectedGuild);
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

  const fetchQueue = async (guildId) => {
    try {
      const response = await axios.get(`${API}/music/queue/${guildId}`);
      setQueue(response.data);
    } catch (error) {
      console.error('Erro ao buscar queue:', error);
    }
  };

  const addToQueue = async () => {
    if (!newSong || !selectedGuild) return;
    try {
      await axios.post(`${API}/music/queue?query=${encodeURIComponent(newSong)}&guild_id=${selectedGuild}&requester=WebPanel`);
      setNewSong('');
      fetchQueue(selectedGuild);
    } catch (error) {
      console.error('Erro ao adicionar música:', error);
    }
  };

  return (
    <div className="space-y-8" data-testid="music-page">
      <div>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-2" data-testid="music-title">
          Gerenciador de Música
        </h1>
        <p className="text-slate-400" data-testid="music-subtitle">
          Controle a playlist do seu servidor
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

      {/* Now Playing */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-8 relative overflow-hidden"
        data-testid="now-playing-section"
      >
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1617994452722-4145e196248b?crop=entropy&cs=srgb&fm=jpg&q=85"
            alt="Music background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-discord-blurple rounded-xl flex items-center justify-center">
              <MusicIcon size={32} className="text-white" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white" data-testid="now-playing-title">
                {queue.length > 0 ? queue[0].query : 'Nenhuma música tocando'}
              </h3>
              <p className="text-slate-400" data-testid="now-playing-requester">
                {queue.length > 0 ? `Solicitado por ${queue[0].requester}` : 'Adicione músicas à queue'}
              </p>
            </div>
          </div>
          <div className="flex gap-4" data-testid="player-controls">
            <button
              className="bg-white/10 hover:bg-white/20 text-white p-3 rounded-full backdrop-blur-md transition-all border border-white/5"
              data-testid="pause-btn"
            >
              <Pause size={24} />
            </button>
            <button
              className="bg-discord-blurple hover:bg-discord-blurple-hover text-white p-3 rounded-full transition-all neon-glow"
              data-testid="play-btn"
            >
              <Play size={24} />
            </button>
            <button
              className="bg-white/10 hover:bg-white/20 text-white p-3 rounded-full backdrop-blur-md transition-all border border-white/5"
              data-testid="skip-btn"
            >
              <SkipForward size={24} />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Add to Queue */}
      <div className="glass-panel p-6" data-testid="add-to-queue-section">
        <h2 className="text-xl font-semibold text-white mb-4" data-testid="add-song-title">
          Adicionar Música
        </h2>
        <div className="flex gap-4">
          <input
            type="text"
            value={newSong}
            onChange={(e) => setNewSong(e.target.value)}
            placeholder="Nome da música ou URL do YouTube"
            className="flex-1 bg-slate-950/50 border border-slate-800 focus:border-discord-blurple focus:ring-1 focus:ring-discord-blurple rounded-lg px-4 py-3 text-slate-200 placeholder:text-slate-600 outline-none transition-all"
            data-testid="song-input"
            onKeyPress={(e) => e.key === 'Enter' && addToQueue()}
          />
          <button
            onClick={addToQueue}
            className="bg-discord-blurple hover:bg-discord-blurple-hover text-white font-semibold py-3 px-6 rounded-full transition-all duration-200 shadow-[0_0_20px_rgba(88,101,242,0.3)] hover:shadow-[0_0_30px_rgba(88,101,242,0.5)] flex items-center gap-2"
            data-testid="add-song-btn"
          >
            <Plus size={20} />
            Adicionar
          </button>
        </div>
      </div>

      {/* Queue */}
      <div className="glass-panel p-6" data-testid="queue-section">
        <h2 className="text-2xl font-semibold text-white mb-6" data-testid="queue-title">
          Próximas na Fila ({queue.length})
        </h2>
        <div className="space-y-3" data-testid="queue-list">
          {queue.length === 0 ? (
            <div className="text-center py-8" data-testid="empty-queue-message">
              <MusicIcon size={48} className="mx-auto text-slate-600 mb-3" />
              <p className="text-slate-400">Queue vazia</p>
            </div>
          ) : (
            queue.map((song, index) => (
              <motion.div
                key={song.id || index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-slate-800/50 rounded-lg p-4 flex items-center justify-between hover:bg-slate-700/50 transition-all border border-white/5"
                data-testid={`queue-item-${index}`}
              >
                <div className="flex items-center gap-4">
                  <span className="text-slate-500 font-mono" data-testid={`queue-item-number-${index}`}>
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-white font-medium" data-testid={`queue-item-query-${index}`}>{song.query}</p>
                    <p className="text-sm text-slate-400" data-testid={`queue-item-requester-${index}`}>
                      Solicitado por {song.requester}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Music;
