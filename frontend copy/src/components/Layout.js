import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Music, Shield, Users, Radio, FileText, LayoutDashboard, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Layout = () => {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const navigation = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Música', path: '/music', icon: Music },
    { name: 'Cargos', path: '/roles', icon: Users },
    { name: 'Canais de Voz', path: '/voice', icon: Radio },
    { name: 'Verificação', path: '/verification', icon: Shield },
    { name: 'Logs', path: '/logs', icon: FileText },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: 'spring', damping: 20 }}
            className="fixed left-0 top-0 h-full w-64 glass-panel border-r border-white/10 z-50"
            data-testid="sidebar"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-8">
                <h1 className="text-2xl font-bold text-gradient" data-testid="app-title">
                  Discord Bot
                </h1>
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="lg:hidden text-slate-400 hover:text-white transition-colors"
                  data-testid="close-sidebar-btn"
                >
                  <X size={24} />
                </button>
              </div>

              <nav className="space-y-2" data-testid="navigation-menu">
                {navigation.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      data-testid={`nav-link-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                        isActive
                          ? 'bg-discord-blurple text-white neon-glow'
                          : 'text-slate-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <Icon size={20} />
                      <span className="font-medium">{item.name}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className={`transition-all duration-300 ${sidebarOpen ? 'lg:ml-64' : 'ml-0'}`}>
        {/* Top Bar */}
        <header className="glass-panel border-b border-white/10 sticky top-0 z-40" data-testid="topbar">
          <div className="flex items-center justify-between px-6 py-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-slate-400 hover:text-white transition-colors"
              data-testid="toggle-sidebar-btn"
            >
              <Menu size={24} />
            </button>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2" data-testid="status-indicator">
                <div className="w-2 h-2 bg-accent-green rounded-full animate-pulse"></div>
                <span className="text-sm text-slate-400">Bot Online</span>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6 md:p-8 lg:p-12" data-testid="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
