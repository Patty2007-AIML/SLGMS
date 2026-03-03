import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import '../styles/globals.css';

import BackgroundCanvas from '../components/3d/BackgroundCanvas';
import AppRoutes from './routes';

function App() {
  return (
    <Router>
      <BackgroundCanvas />
      <div className="min-h-screen bg-gradient-to-br from-cyan-100 to-blue-200">
        <AppRoutes />
      </div>
    </Router>
  );
}

export default App;
