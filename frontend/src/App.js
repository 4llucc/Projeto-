import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Music from './pages/Music';
import Roles from './pages/Roles';
import Voice from './pages/Voice';
import Verification from './pages/Verification';
import Logs from './pages/Logs';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="music" element={<Music />} />
          <Route path="roles" element={<Roles />} />
          <Route path="voice" element={<Voice />} />
          <Route path="verification" element={<Verification />} />
          <Route path="logs" element={<Logs />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
