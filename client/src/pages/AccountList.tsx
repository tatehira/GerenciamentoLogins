import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../lib/api';
import { Eye, EyeOff, Plus, Trash2, Copy, Search } from 'lucide-react';

interface Account {
    id: string;
    identifier: string;
    notes?: string;
    password?: string; // Only after reveal
}

const AccountList = () => {
    const { platformId } = useParams();
    const [accounts, setAccounts] = useState<Account[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // New Account State
    const [newIdentity, setNewIdentity] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [newNotes, setNewNotes] = useState('');

    useEffect(() => {
        loadAccounts();
    }, [platformId]);

    const loadAccounts = () => {
        api.get(`/accounts?platformId=${platformId}`).then(res => setAccounts(res.data));
    };

    const createAccount = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post('/accounts', {
                platformId: Number(platformId),
                identifier: newIdentity,
                password: newPassword,
                notes: newNotes
            });
            setIsModalOpen(false);
            setNewIdentity('');
            setNewPassword('');
            setNewNotes('');
            loadAccounts();
        } catch (err) {
            alert('Erro ao criar conta');
        }
    };

    const revealPassword = async (id: string) => {
        try {
            const res = await api.get(`/accounts/${id}/reveal`);
            setAccounts(prev => prev.map(acc => {
                if (acc.id === id) return { ...acc, password: res.data.password };
                return acc;
            }));
        } catch (err) {
            alert('Erro ao revelar senha');
        }
    };

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        // Could add toast here
    };

    return (
        <div>
            <div className="flex items-center gap-2 mb-6 text-gray-400">
                <Link to="/" className="hover:text-white">Dashboard</Link>
                <span>/</span>
                <button onClick={() => window.history.back()} className="hover:text-white">Plataformas</button>
                <span>/</span>
                <span className="text-white">Contas</span>
            </div>

            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Minhas Contas</h2>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-primary hover:bg-indigo-600 text-white px-4 py-2 rounded flex items-center gap-2"
                >
                    <Plus size={20} /> Nova Conta
                </button>
            </div>

            <div className="grid gap-4">
                {accounts.map(acc => (
                    <div key={acc.id} className="bg-surface border border-gray-700 p-4 rounded-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex-1">
                            <div className="text-lg font-semibold flex items-center gap-2">
                                {acc.identifier}
                                <button onClick={() => copyToClipboard(acc.identifier)} className="text-gray-500 hover:text-white" title="Copiar usuario">
                                    <Copy size={16} />
                                </button>
                            </div>
                            {acc.notes && <p className="text-gray-400 text-sm mt-1">{acc.notes}</p>}
                        </div>

                        <div className="flex items-center gap-3 bg-background p-2 rounded border border-gray-800">
                            <div className="min-w-[150px] font-mono text-center">
                                {acc.password ? acc.password : '•••••••••••••'}
                            </div>
                            <button
                                onClick={() => acc.password ? copyToClipboard(acc.password) : revealPassword(acc.id)}
                                className="text-secondary hover:text-white p-1"
                                title={acc.password ? "Copiar" : "Revelar"}
                            >
                                {acc.password ? <Copy size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>
                ))}

                {accounts.length === 0 && (
                    <div className="text-center py-10 text-gray-500">
                        Nenhuma conta cadastrada nesta plataforma.
                    </div>
                )}
            </div>

            {/* Modal simples */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4">
                    <div className="bg-surface p-6 rounded-xl w-full max-w-md border border-gray-600">
                        <h3 className="text-xl font-bold mb-4">Adicionar Conta</h3>
                        <form onSubmit={createAccount} className="space-y-4">
                            <input
                                placeholder="Email ou Usuário"
                                className="w-full bg-background border border-gray-600 rounded p-2"
                                value={newIdentity}
                                onChange={e => setNewIdentity(e.target.value)}
                                required
                            />
                            <input
                                type="password"
                                placeholder="Senha"
                                className="w-full bg-background border border-gray-600 rounded p-2"
                                value={newPassword}
                                onChange={e => setNewPassword(e.target.value)}
                                required
                            />
                            <textarea
                                placeholder="Observações (Opcional)"
                                className="w-full bg-background border border-gray-600 rounded p-2"
                                value={newNotes}
                                onChange={e => setNewNotes(e.target.value)}
                            />
                            <div className="flex justify-end gap-2 pt-2">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 hover:bg-gray-700 rounded">Cancelar</button>
                                <button type="submit" className="px-4 py-2 bg-primary rounded">Salvar</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AccountList;
