import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, Home } from 'lucide-react';

const Layout = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-background text-gray-100 flex flex-col">
            <header className="bg-surface border-b border-gray-700 py-4 px-6 flex justify-between items-center shadow-md">
                <Link to="/" className="text-xl font-bold text-primary flex items-center gap-2">
                    <Home className="w-6 h-6" /> Hub de Contas
                </Link>
                <div className="flex items-center gap-4">
                    <span className="text-sm text-gray-400">Olá, {user?.name}</span>
                    <button
                        onClick={handleLogout}
                        className="p-2 hover:bg-gray-700 rounded-full transition-colors text-red-400"
                        title="Sair"
                    >
                        <LogOut className="w-5 h-5" />
                    </button>
                </div>
            </header>
            <main className="flex-1 p-6 container mx-auto max-w-5xl">
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
