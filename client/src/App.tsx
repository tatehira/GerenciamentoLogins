import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import PlatformList from './pages/PlatformList';
import AccountList from './pages/AccountList';

function App() {
    return (
        <AuthProvider>
            <Routes>
                <Route path="/login" element={<Login />} />

                <Route element={<ProtectedRoute />}>
                    <Route element={<Layout />}>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/category/:categoryId" element={<PlatformList />} />
                        <Route path="/platform/:platformId" element={<AccountList />} />
                    </Route>
                </Route>
            </Routes>
        </AuthProvider>
    );
}

export default App;
