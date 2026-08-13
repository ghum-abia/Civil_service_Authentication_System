import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login  from './pages/Login';
import DashboardLayout  from './components/layout/DashboardLayout';
import ProtectedRoute  from './components/ProtectedRoute/ProtectedRoute';

import  CivilServants from './pages/CivilServants';
import  MDAs  from './pages/MDAs';
import  Leaves  from './pages/Leaves';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route path="servants" element={<CivilServants />} />
            <Route path="mdas" element={<MDAs />} />
            <Route path="leaves" element={<Leaves />} />
          </Route>
        </Route>

        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;