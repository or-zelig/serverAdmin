import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastProvider } from './components/Toast';
import { Sites } from './pages/Sites';
import { Monitoring } from './pages/Monitoring';
import { ConfigTypes } from './pages/ConfigTypes';
import { Registration } from './pages/Registration';
import './styles/global.css';
import './styles/components.css';
import './styles/layout.css';

function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/sites" replace />} />
          <Route path="/sites" element={<Sites />} />
          <Route path="/monitoring" element={<Monitoring />} />
          <Route path="/config-types" element={<ConfigTypes />} />
          <Route path="/registration" element={<Registration />} />
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  );
}

export default App;
