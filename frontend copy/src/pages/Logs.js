import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { FileText, Activity, AlertCircle } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Logs = () => {
  const [guilds, setGuilds] = useState([]);
  const [selectedGuild, setSelectedGuild] = useState(null);
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    fetchGuilds();
  }, []);

  useEffect(() => {
    if (selectedGuild) {
      fetchLogs(selectedGuild);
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

  const fetchLogs = async (guildId) => {
    try {
      const response = await axios.get(`${API}/logs/${guildId}`);
      setLogs(response.data);
    } catch (error) {
      console.error('Erro ao buscar logs:', error);
    }
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString('pt-BR');
  };

  return (
    <div className="space-y-8" data-testid="logs-page">
      <div>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-2" data-testid="logs-title">
          Logs de Atividade
        </h1>
        <p className="text-slate-400" data-testid="logs-subtitle">
          Acompanhe todas as ações do servidor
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

      {/* Logs List */}
      <div className="glass-panel p-6" data-testid="logs-section">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-white" data-testid="logs-list-title">
            Histórico de Atividades
          </h2>
          <button
            onClick={() => fetchLogs(selectedGuild)}
            className="bg-white/10 hover:bg-white/20 text-white font-medium py-2 px-4 rounded-full backdrop-blur-md transition-all border border-white/5"
            data-testid="refresh-logs-btn"
          >
            Atualizar
          </button>
        </div>

        <div className="space-y-3" data-testid="logs-list">
          {logs.length === 0 ? (
            <div className="text-center py-12" data-testid="no-logs-message">
              <FileText size={48} className="mx-auto text-slate-600 mb-3" />
              <p className="text-slate-400">Nenhum log encontrado</p>
              <p className="text-sm text-slate-500 mt-2">
                Os logs aparecerão aqui conforme as ações forem realizadas
              </p>
            </div>
          ) : (
            logs.map((log, index) => (
              <motion.div
                key={log.id || index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.03 }}
                className="bg-slate-800/50 rounded-lg p-4 hover:bg-slate-700/50 transition-all border border-white/5"
                data-testid={`log-entry-${index}`}
              >
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-discord-blurple/20 rounded-lg mt-1">
                    <Activity size={20} className="text-discord-blurple" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-white" data-testid={`log-action-${index}`}>
                        {log.action}
                      </h3>
                      <span className="text-sm text-slate-500" data-testid={`log-timestamp-${index}`}>
                        {formatDate(log.timestamp)}
                      </span>
                    </div>
                    <p className="text-sm text-slate-400 mb-1" data-testid={`log-user-${index}`}>
                      Usuário: <span className="text-slate-300">{log.user}</span>
                    </p>
                    <p className="text-sm text-slate-400" data-testid={`log-details-${index}`}>
                      {log.details}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>

      {/* Info Box */}
      <div className="glass-panel p-6 border-l-4 border-accent-cyan" data-testid="info-box">
        <div className="flex gap-4">
          <AlertCircle size={24} className="text-accent-cyan flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-white mb-2" data-testid="info-title">
              Sobre os Logs
            </h3>
            <p className="text-sm text-slate-400" data-testid="info-description">
              Os logs são registrados automaticamente quando ações importantes são realizadas no servidor,
              como adição/remoção de cargos, criação de canais, e verificações de membros.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Logs;
