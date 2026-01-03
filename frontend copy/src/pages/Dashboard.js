import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Server, Users, Music, Activity } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const StatCard = ({ title, value, icon: Icon, color }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
    className="glass-panel p-6 hover:border-discord-blurple/30 transition-colors cursor-pointer group"
    data-testid={`stat-card-${title.toLowerCase().replace(/\s+/g, '-')}`}
  >
    <div className="flex items-center justify-between">
      <div>
        <p className="text-slate-400 text-sm mb-1">{title}</p>
        <p className="text-3xl font-bold text-white" data-testid={`stat-value-${title.toLowerCase().replace(/\s+/g, '-')}`}>{value}</p>
      </div>
      <div className={`p-4 rounded-xl bg-${color}/10 group-hover:bg-${color}/20 transition-colors`}>
        <Icon size={32} className={`text-${color}`} />
      </div>
    </div>
  </motion.div>
);

const Dashboard = () => {
  const [stats, setStats] = useState({
    status: 'carregando...',
    guilds: 0,
    users: 0,
    username: 'Bot'
  });
  const [guilds, setGuilds] = useState([]);

  useEffect(() => {
    fetchBotStatus();
    fetchGuilds();
  }, []);

  const fetchBotStatus = async () => {
    try {
      const response = await axios.get(`${API}/bot/status`);
      setStats(response.data);
    } catch (error) {
      console.error('Erro ao buscar status:', error);
      setStats({ status: 'offline', guilds: 0, users: 0, username: 'Bot' });
    }
  };

  const fetchGuilds = async () => {
    try {
      const response = await axios.get(`${API}/guilds`);
      setGuilds(response.data);
    } catch (error) {
      console.error('Erro ao buscar servidores:', error);
    }
  };

  return (
    <div className="space-y-8" data-testid="dashboard-page">
      <div>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-2" data-testid="dashboard-title">
          Dashboard
        </h1>
        <p className="text-slate-400" data-testid="dashboard-subtitle">
          Visão geral do seu bot Discord
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" data-testid="stats-grid">
        <StatCard title="Status" value={stats.status} icon={Activity} color="accent-green" />
        <StatCard title="Servidores" value={stats.guilds} icon={Server} color="discord-blurple" />
        <StatCard title="Usuários" value={stats.users} icon={Users} color="discord-pink" />
        <StatCard title="Músicas" value="0" icon={Music} color="accent-cyan" />
      </div>

      {/* Guilds List */}
      <div className="glass-panel p-6" data-testid="guilds-section">
        <h2 className="text-2xl font-semibold text-white mb-6" data-testid="guilds-title">
          Servidores Conectados
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" data-testid="guilds-grid">
          {guilds.length === 0 ? (
            <div className="col-span-full text-center py-8" data-testid="no-guilds-message">
              <p className="text-slate-400">Nenhum servidor conectado</p>
              <p className="text-sm text-slate-500 mt-2">Configure o DISCORD_BOT_TOKEN no backend/.env</p>
            </div>
          ) : (
            guilds.map((guild) => (
              <motion.div
                key={guild.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-slate-800/50 rounded-xl p-4 hover:bg-slate-700/50 transition-all cursor-pointer border border-white/5"
                data-testid={`guild-card-${guild.id}`}
              >
                <div className="flex items-center gap-3">
                  {guild.icon ? (
                    <img src={guild.icon} alt={guild.name} className="w-12 h-12 rounded-full" />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-discord-blurple flex items-center justify-center text-white font-bold">
                      {guild.name.charAt(0)}
                    </div>
                  )}
                  <div>
                    <h3 className="font-semibold text-white" data-testid={`guild-name-${guild.id}`}>{guild.name}</h3>
                    <p className="text-sm text-slate-400" data-testid={`guild-members-${guild.id}`}>{guild.member_count} membros</p>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="glass-panel p-6" data-testid="quick-actions-section">
        <h2 className="text-2xl font-semibold text-white mb-6" data-testid="quick-actions-title">
          Ações Rápidas
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4" data-testid="quick-actions-grid">
          <button
            className="bg-discord-blurple hover:bg-discord-blurple-hover text-white font-semibold py-3 px-6 rounded-full transition-all duration-200 shadow-[0_0_20px_rgba(88,101,242,0.3)] hover:shadow-[0_0_30px_rgba(88,101,242,0.5)] hover:-translate-y-0.5"
            data-testid="quick-action-refresh-btn"
            onClick={() => {
              fetchBotStatus();
              fetchGuilds();
            }}
          >
            Atualizar Status
          </button>
          <button
            className="bg-white/10 hover:bg-white/20 text-white font-medium py-3 px-6 rounded-full backdrop-blur-md transition-all border border-white/5"
            data-testid="quick-action-music-btn"
          >
            Gerenciar Música
          </button>
          <button
            className="bg-white/10 hover:bg-white/20 text-white font-medium py-3 px-6 rounded-full backdrop-blur-md transition-all border border-white/5"
            data-testid="quick-action-roles-btn"
          >
            Configurar Cargos
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
