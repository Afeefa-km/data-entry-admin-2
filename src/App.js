

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Login from './pages/Login';
import Sidebar from './components/Sidebar';
import ClientManagement from './pages/ClientManagement';
import ProjectManagement from './pages/ProjectManagement';
import FormManagement from './pages/FormManagement';
import Dashboard from './pages/Dashboard';
import AllocatedProjects from './pages/AllocatedProjects';
import AllAllocatedProjects from './pages/AllAllocatedProjects';

const MainLayout = () => (
  <div className="flex h-screen bg-gray-100">
    <Sidebar />
    <div className="flex-1 flex flex-col overflow-hidden">
      <Outlet />
    </div>
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route path="/" element={<MainLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="projects" element={<ProjectManagement />} />
          <Route path="projects/:projectId/forms" element={<FormManagement />} />
          <Route path="clients" element={<ClientManagement />} />
          <Route path="clients/:clientId/allocated-projects" element={<AllocatedProjects />} />
          <Route path="all-allocated-projects" element={<AllAllocatedProjects />} />
          {/* <Route path="posts" element={<div className="p-8"><h1>Posts</h1><p>Manage your posts here.</p></div>} />
          <Route path="schedules" element={<div className="p-8"><h1>Schedules</h1><p>Manage your schedules here.</p></div>} />
          <Route path="refunds" element={<div className="p-8"><h1>Refunds</h1><p>Manage refunds here.</p></div>} />
          <Route path="upload" element={<div className="p-8"><h1>Upload Data</h1><p>Upload your data here.</p></div>} /> */}
        </Route>

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
