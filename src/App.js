import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import ResponsiveDrawer from './components/ResponsiveDrawer';
import BatterySubscriber from './features/battery/BatterySubscriber';
import HomePage from './pages/HomePage';
import StatusPage from './pages/StatusPage';
import SettingsPage from './pages/SettingsPage';
import SendStringPage from './pages/SendStringPage';
import RecordPage from './pages/RecordPage';
import { Box, Toolbar } from '@mui/material';

function App() {
  return (
    <Router>
      <BatterySubscriber />
      <Header />
      <Box sx={{ display: 'flex' }}>
        <ResponsiveDrawer />
        <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
          <Toolbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/status" element={<StatusPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/send-string" element={<SendStringPage />} />
            <Route path="/record" element={<RecordPage />} />
          </Routes>
        </Box>
      </Box>
    </Router>
  );
}

export default App;
