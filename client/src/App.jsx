import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Analytics from './pages/Analytics';
import Notifications from './pages/Notifications';
import { StocksProvider } from './context/StocksContext';
import { FaHome, FaChartPie, FaBell } from 'react-icons/fa';
import useStocks from './hooks/useStocks';


function TopNav() {
  const { notifications } = useStocks();

  const unread = notifications.filter(n => !n.read).length;
  return (
    <nav className="topnav">
      <Link to="/" className="nav-item"><FaHome /> Home</Link>
      <Link to="/analytics" className="nav-item"><FaChartPie /> Analytics</Link>
      <Link to="/notifications" className="nav-item">
        <FaBell /> Notifications {unread > 0 && <span className="badge">{unread}</span>}
      </Link>
    </nav>
  );
}

export default function App() {
  return (
    <StocksProvider>
      <BrowserRouter>
        <TopNavWrapper />
        <main className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/notifications" element={<Notifications />} />
          </Routes>
        </main>
      </BrowserRouter>
    </StocksProvider>
  );
}

// TopNavWrapper uses hook inside provider
function TopNavWrapper() {
  return (
    <div>
      <TopNav />
    </div>
  );
}
