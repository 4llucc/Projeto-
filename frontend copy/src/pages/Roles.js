import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Users, Crown, Shield } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Roles = () => {
  const [guilds, setGuilds] = useState([]);
  const [selectedGuild, setSelectedGuild] = useState(null);
  const [roles, setRoles] = useState([]);

  useEffect(() => {
    fetchGuilds();
  }, []);

  useEffect(() => {
    if (selectedGuild) {
      fetchRoles(selectedGuild);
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

  const fetchRoles = async (guildId) => {
    try {
      const response = await axios.get(`${API}/roles/${guildId}`);
      setRoles(response.data);
    } catch (error) {
      console.error('Erro ao buscar cargos:', error);
    }
  };

  return (
    <div className="space-y-8" data-testid="roles-page">
      <div>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-2" data-testid="roles-title">
          Gerenciador de Cargos
        </h1>
        <p className="text-slate-400" data-testid="roles-subtitle">
          Gerencie os cargos do seu servidor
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

      {/* Roles List */}
      <div className="glass-panel p-6" data-testid="roles-section">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-white" data-testid="roles-list-title">
            Cargos ({roles.length})
          </h2>
          <button
            className="bg-discord-blurple hover:bg-discord-blurple-hover text-white font-semibold py-2 px-4 rounded-full transition-all duration-200"
            data-testid="create-role-btn"
          >
            Criar Cargo
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4" data-testid="roles-grid">
          {roles.length === 0 ? (
            <div className="col-span-full text-center py-8" data-testid="no-roles-message">
              <Users size={48} className="mx-auto text-slate-600 mb-3" />
              <p className="text-slate-400">Nenhum cargo encontrado</p>
              <p className="text-sm text-slate-500 mt-2">Configure o bot no servidor Discord</p>
            </div>
          ) : (
            roles.map((role, index) => (
              <motion.div
                key={role.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className="bg-slate-800/50 rounded-xl p-4 hover:bg-slate-700/50 transition-all cursor-pointer border border-white/5 group"
                data-testid={`role-card-${index}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: role.color || '#99AAB5' }}
                      data-testid={`role-color-${index}`}
                    ></div>
                    <div>
                      <h3 className="font-semibold text-white" data-testid={`role-name-${index}`}>{role.name}</h3>
                      <p className="text-sm text-slate-400" data-testid={`role-position-${index}`}>
                        Posição: {role.position}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    {role.position < 5 && (
                      <Crown size={20} className="text-yellow-500" data-testid={`role-admin-icon-${index}`} />
                    )}
                    <Shield size={20} className="text-slate-400" data-testid={`role-shield-icon-${index}`} />
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>

      {/* Role Commands */}
      <div className="glass-panel p-6" data-testid="role-commands-section">
        <h2 className="text-xl font-semibold text-white mb-4" data-testid="commands-title">
          Comandos Disponíveis
        </h2>
        <div className="space-y-3" data-testid="commands-list">
          <div className="bg-slate-800/50 rounded-lg p-4 border border-white/5" data-testid="command-addrole">
            <code className="text-accent-cyan font-mono">!addrole @usuário @cargo</code>
            <p className="text-sm text-slate-400 mt-1">Adiciona um cargo a um membro</p>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-4 border border-white/5" data-testid="command-removerole">
            <code className="text-accent-cyan font-mono">!removerole @usuário @cargo</code>
            <p className="text-sm text-slate-400 mt-1">Remove um cargo de um membro</p>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-4 border border-white/5" data-testid="command-listroles">
            <code className="text-accent-cyan font-mono">!listroles</code>
            <p className="text-sm text-slate-400 mt-1">Lista todos os cargos do servidor</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Roles;
