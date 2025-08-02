import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

import NavBar from './components/NavBar';
import Home from './pages/Home';
import Status from './pages/Status';
import Settings from './pages/Settings';
import SendString from './pages/SendString';

function App() {
  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/status" element={<Status />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/send-string" element={<SendString />} />
      </Routes>
    </Router>
  );
}

export default App;

