import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Shield, CheckCircle, AlertCircle } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Verification = () => {
  const [guilds, setGuilds] = useState([]);
  const [selectedGuild, setSelectedGuild] = useState(null);
  const [config, setConfig] = useState({ enabled: false, verified_role_name: 'Verificado' });

  useEffect(() => {
    fetchGuilds();
  }, []);

  useEffect(() => {
    if (selectedGuild) {
      fetchConfig(selectedGuild);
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

  const fetchConfig = async (guildId) => {
    try {
      const response = await axios.get(`${API}/verification/${guildId}`);
      setConfig(response.data);
    } catch (error) {
      console.error('Erro ao buscar configuração:', error);
    }
  };

  const updateConfig = async () => {
    if (!selectedGuild) {
      alert('Por favor, selecione um servidor primeiro');
      return;
    }
    
    try {
      await axios.post(`${API}/verification`, {
        ...config,
        guild_id: selectedGuild
      });
      alert('Configuração atualizada com sucesso!');
    } catch (error) {
      console.error('Erro ao atualizar:', error);
      alert('Erro ao atualizar configuração');
    }
  };

  return (
    <div className="space-y-8" data-testid="verification-page">
      <div>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-2" data-testid="verification-title">
          Sistema de Verificação
        </h1>
        <p className="text-slate-400" data-testid="verification-subtitle">
          Configure o sistema de verificação do servidor
        </p>
      </div>

      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-panel p-8 relative overflow-hidden"
        data-testid="hero-section"
      >
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1639503547276-90230c4a4198?crop=entropy&cs=srgb&fm=jpg&q=85"
            alt="Security background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 flex items-center gap-6">
          <div className="p-6 bg-discord-blurple/20 rounded-2xl">
            <Shield size={64} className="text-discord-blurple" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-white mb-2" data-testid="hero-title">
              Proteção do Servidor
            </h2>
            <p className="text-slate-300" data-testid="hero-description">
              Sistema de verificação para manter seu servidor seguro
            </p>
          </div>
        </div>
      </motion.div>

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

      {/* Configuration */}
      <div className="glass-panel p-6" data-testid="config-section">
        <h2 className="text-2xl font-semibold text-white mb-6" data-testid="config-title">
          Configurações
        </h2>
        
        <div className="space-y-6">
          {/* Enable/Disable */}
          <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg" data-testid="enable-toggle">
            <div className="flex items-center gap-3">
              {config.enabled ? (
                <CheckCircle size={24} className="text-accent-green" />
              ) : (
                <AlertCircle size={24} className="text-slate-500" />
              )}
              <div>
                <h3 className="font-semibold text-white" data-testid="enable-label">Sistema de Verificação</h3>
                <p className="text-sm text-slate-400" data-testid="enable-description">
                  {config.enabled ? 'Ativado' : 'Desativado'}
                </p>
              </div>
            </div>
            <button
              onClick={() => setConfig({ ...config, enabled: !config.enabled })}
              className={`relative w-14 h-7 rounded-full transition-colors ${
                config.enabled ? 'bg-accent-green' : 'bg-slate-700'
              }`}
              data-testid="enable-switch"
            >
              <div
                className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-transform ${
                  config.enabled ? 'translate-x-8' : 'translate-x-1'
                }`}
              ></div>
            </button>
          </div>

          {/* Role Name */}
          <div data-testid="role-name-input">
            <label className="text-sm text-slate-400 mb-2 block">Nome do Cargo de Verificado</label>
            <input
              type="text"
              value={config.verified_role_name}
              onChange={(e) => setConfig({ ...config, verified_role_name: e.target.value })}
              className="w-full bg-slate-950/50 border border-slate-800 focus:border-discord-blurple focus:ring-1 focus:ring-discord-blurple rounded-lg px-4 py-3 text-slate-200 outline-none transition-all"
              placeholder="Verificado"
              data-testid="role-name-field"
            />
          </div>

          {/* Save Button */}
          <button
            onClick={updateConfig}
            className="w-full bg-discord-blurple hover:bg-discord-blurple-hover text-white font-semibold py-3 px-6 rounded-full transition-all duration-200 shadow-[0_0_20px_rgba(88,101,242,0.3)] hover:shadow-[0_0_30px_rgba(88,101,242,0.5)]"
            data-testid="save-config-btn"
          >
            Salvar Configurações
          </button>
        </div>
      </div>

      {/* How it Works */}
      <div className="glass-panel p-6" data-testid="how-it-works-section">
        <h2 className="text-xl font-semibold text-white mb-4" data-testid="how-it-works-title">
          Como Funciona
        </h2>
        <div className="space-y-4" data-testid="steps-list">
          <div className="flex gap-4" data-testid="step-1">
            <div className="flex-shrink-0 w-8 h-8 bg-discord-blurple rounded-full flex items-center justify-center text-white font-bold">
              1
            </div>
            <div>
              <h3 className="font-semibold text-white mb-1">Configure o Sistema</h3>
              <p className="text-sm text-slate-400">
                Use o comando <code className="text-accent-cyan">!setupverify</code> no Discord
              </p>
            </div>
          </div>
          <div className="flex gap-4" data-testid="step-2">
            <div className="flex-shrink-0 w-8 h-8 bg-discord-blurple rounded-full flex items-center justify-center text-white font-bold">
              2
            </div>
            <div>
              <h3 className="font-semibold text-white mb-1">Usuários se Verificam</h3>
              <p className="text-sm text-slate-400">
                Membros usam <code className="text-accent-cyan">!verify</code> para se verificar
              </p>
            </div>
          </div>
          <div className="flex gap-4" data-testid="step-3">
            <div className="flex-shrink-0 w-8 h-8 bg-discord-blurple rounded-full flex items-center justify-center text-white font-bold">
              3
            </div>
            <div>
              <h3 className="font-semibold text-white mb-1">Acesso Liberado</h3>
              <p className="text-sm text-slate-400">
                Após verificação, o membro recebe o cargo e acesso aos canais
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Verification;
