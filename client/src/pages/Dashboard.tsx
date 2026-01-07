import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../lib/api';
import { MonitorPlay, Gamepad2, Landmark } from 'lucide-react';

interface Category {
    id: number;
    name: string;
    slug: string;
}

const Dashboard = () => {
    const [categories, setCategories] = useState<Category[]>([]);

    useEffect(() => {
        api.get('/platforms/categories').then(res => setCategories(res.data));
    }, []);

    const getIcon = (slug: string) => {
        switch (slug) {
            case 'streaming': return <MonitorPlay className="w-12 h-12 mb-4 text-purple-400" />;
            case 'games': return <Gamepad2 className="w-12 h-12 mb-4 text-green-400" />;
            case 'banks': return <Landmark className="w-12 h-12 mb-4 text-yellow-400" />;
            default: return null;
        }
    };

    const getColor = (slug: string) => {
        switch (slug) {
            case 'streaming': return 'hover:border-purple-500/50 hover:bg-purple-900/10';
            case 'games': return 'hover:border-green-500/50 hover:bg-green-900/10';
            case 'banks': return 'hover:border-yellow-500/50 hover:bg-yellow-900/10';
            default: return 'hover:border-primary/50';
        }
    };

    return (
        <div>
            <h2 className="text-2xl font-bold mb-6">Categorias</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {categories.map(cat => (
                    <Link
                        key={cat.id}
                        to={`/category/${cat.id}`}
                        className={`bg-surface border border-gray-700 p-8 rounded-xl flex flex-col items-center justify-center transition-all transform hover:-translate-y-1 ${getColor(cat.slug)}`}
                    >
                        {getIcon(cat.slug)}
                        <span className="text-xl font-semibold">{cat.name}</span>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Dashboard;
