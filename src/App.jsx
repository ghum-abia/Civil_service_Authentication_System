import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Login  from './pages/Login';
import DashboardLayout  from './components/layout/DashboardLayout';
import ProtectedRoute  from './components/ProtectedRoute/ProtectedRoute';
import ManageDepartment  from './pages/ManageDepartment';

import  CivilServants from './pages/CivilServants';
import  MDAs  from './pages/MDAs';
import  Leaves  from './pages/Leaves';
import Dashboard from './pages/Dashboard';

export function App() {
  return (
    <BrowserRouter>
    <ToastContainer position="top-right" autoClose={2000} />
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="servants" element={<CivilServants />} />
            <Route path="departments" element={<ManageDepartment />} />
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