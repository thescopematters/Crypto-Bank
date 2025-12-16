import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import Home from './pages/dashboard/Home';
import Wallet from './pages/dashboard/Wallet';
import Transactions from './pages/dashboard/Transactions';
import Services from './pages/dashboard/Services';
import Compliance from './pages/dashboard/Compliance';
import Settings from './pages/dashboard/Settings';
import Login from './pages/auth/Login';
import KYC from './pages/auth/KYC';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Home />} />
          <Route path="wallets" element={<Wallet />} />
          <Route path="transactions" element={<Transactions />} />
          <Route path="services" element={<Services />} />
          <Route path="compliance" element={<Compliance />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/kyc" element={<KYC />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
