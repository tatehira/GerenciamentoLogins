import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../lib/api';

interface Platform {
    id: number;
    name: string;
    logoUrl?: string; // We'll simulate this with text or generic icons for MVP
}

const PlatformList = () => {
    const { categoryId } = useParams();
    const [platforms, setPlatforms] = useState<Platform[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get(`/platforms?categoryId=${categoryId}`)
            .then(res => setPlatforms(res.data))
            .finally(() => setLoading(false));
    }, [categoryId]);

    if (loading) return <div>Carregando...</div>;

    return (
        <div>
            <div className="flex items-center gap-2 mb-6 text-gray-400">
                <Link to="/" className="hover:text-white">Dashboard</Link>
                <span>/</span>
                <span className="text-white">Plataformas</span>
            </div>

            <h2 className="text-2xl font-bold mb-6">Selecione uma Plataforma</h2>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {platforms.map(p => (
                    <Link
                        key={p.id}
                        to={`/platform/${p.id}`}
                        className="bg-surface border border-gray-700 p-6 rounded-lg flex flex-col items-center justify-center hover:bg-gray-700 transition-colors aspect-square text-center"
                    >
                        {/* Placeholder for real logo */}
                        <div className="w-12 h-12 bg-gray-600 rounded-full mb-3 flex items-center justify-center text-xl font-bold">
                            {p.name.charAt(0)}
                        </div>
                        <span className="font-medium">{p.name}</span>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default PlatformList;
