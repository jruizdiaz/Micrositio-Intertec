
import React, { useState } from 'react';
import ProcessFlow from './components/ProcessFlow';
import Dashboard from './components/Dashboard';
import InteractiveMap from './components/InteractiveMap';
import Team from './components/Team';
import Landing360 from './components/Landing360';
import { Wine, BarChart3, Map, Users } from 'lucide-react';

type View = 'process' | 'dashboard' | 'map' | 'team';

const App: React.FC = () => {
    const [activeView, setActiveView] = useState<View>('process');
    const [showLanding, setShowLanding] = useState<boolean>(true);

    if (showLanding) {
        return <Landing360 onEnter={() => setShowLanding(false)} />;
    }

    const renderView = () => {
        switch (activeView) {
            case 'process':
                return <ProcessFlow />;
            case 'dashboard':
                return <Dashboard />;
            case 'map':
                return <InteractiveMap />;
            case 'team':
                return <Team />;
            default:
                return <ProcessFlow />;
        }
    };
    
    const NavButton = ({ view, label, icon }: { view: View; label: string; icon: React.ReactNode }) => {
        const isActive = activeView === view;
        return (
            <button
                onClick={() => setActiveView(view)}
                className={`flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-2 px-4 py-2 rounded-lg transition-all duration-300 transform ${
                    isActive
                        ? 'bg-rose-800 text-white shadow-lg scale-105'
                        : 'text-rose-800 hover:bg-rose-100 hover:scale-105'
                }`}
            >
                {icon}
                <span className="text-xs sm:text-sm font-medium">{label}</span>
            </button>
        );
    };

    return (
        <div className="min-h-screen bg-rose-50 flex flex-col">
            <header className="bg-white/80 backdrop-blur-sm shadow-md p-4 sticky top-0 z-10">
                <div className="container mx-auto flex flex-col sm:flex-row justify-between items-center">
                    <div className="text-center sm:text-left mb-4 sm:mb-0">
                        <h1 className="text-2xl font-bold text-rose-900 tracking-tight">Viñedos del Sol</h1>
                        <p className="text-sm text-stone-600">Explorador de la Vitivinicultura</p>
                    </div>
                    <nav className="grid grid-cols-2 sm:flex gap-2">
                        <NavButton view="process" label="Proceso" icon={<Wine size={20} />} />
                        <NavButton view="dashboard" label="Dashboards" icon={<BarChart3 size={20} />} />
                        <NavButton view="map" label="Mapa" icon={<Map size={20} />} />
                        <NavButton view="team" label="Equipo" icon={<Users size={20} />} />
                    </nav>
                </div>
            </header>
            <main className="flex-grow container mx-auto p-4 sm:p-6 lg:p-8">
                {renderView()}
            </main>
            <footer className="text-center p-4 text-xs text-stone-500 border-t border-rose-100">
                Proyecto InterTec 2025 | Inspirado en la colaboración y la pasión por el vino.
            </footer>
        </div>
    );
};

export default App;