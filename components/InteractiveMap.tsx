
import React, { useState, useEffect } from 'react';

interface Winery {
    id: number;
    name: string;
    region: string;
    description: string;
    position: { top: string; left: string };
}

const wineries: Winery[] = [
    { id: 1, name: 'Bodega Cielos Andinos', region: 'Valle de Uco, Mendoza', description: 'Especializada en Malbec de altura, con viñedos a más de 1200 msnm.', position: { top: '45%', left: '40%' } },
    { id: 2, name: 'Viñedos del Zonda', region: 'Valle de Zonda, San Juan', description: 'Reconocida por su Syrah y vinos de gran estructura gracias al sol sanjuanino.', position: { top: '30%', left: '45%' } },
    { id: 3, name: 'Finca La Quebrada', region: 'Cafayate, Salta', description: 'Produce Torrontés de renombre mundial, con un perfil aromático único.', position: { top: '15%', left: '55%' } },
    { id: 4, name: 'Bodega del Fin del Mundo', region: 'San Patricio del Chañar, Neuquén', description: 'Pioneros en la vitivinicultura de la Patagonia, destacando por su Pinot Noir.', position: { top: '75%', left: '38%' } },
    { id: 5, name: 'Viña Mesopotamia', region: 'Colón, Entre Ríos', description: 'Un proyecto innovador que recupera la tradición vitivinícola en la región del Litoral.', position: { top: '45%', left: '75%' } },
];

const InteractiveMap: React.FC = () => {
    const [selectedWinery, setSelectedWinery] = useState<Winery | null>(wineries[0]);
    const [isAnimated, setIsAnimated] = useState(false);

    useEffect(() => {
        // Trigger animation shortly after component mounts
        const timer = setTimeout(() => {
            setIsAnimated(true);
        }, 100); // Small delay to ensure animation runs

        return () => clearTimeout(timer); // Cleanup on unmount
    }, []);


    return (
        <div>
            <h2 className="text-3xl font-bold text-rose-900 mb-2 text-center">Mapa Interactivo de Bodegas</h2>
            <p className="text-center text-stone-600 mb-8 max-w-2xl mx-auto">Explore las principales regiones vitivinícolas y descubra las bodegas que dan vida a nuestros vinos. Haga clic en un punto para ver más detalles.</p>
            
            <div className="flex flex-col md:flex-row gap-8">
                <div className="w-full md:w-2/3 h-96 md:h-[500px] bg-rose-100 rounded-lg shadow-inner border border-rose-200 relative overflow-hidden">
                    {/* Stylized SVG Map of Argentina */}
                    <div className="absolute inset-0 flex items-center justify-center p-4">
                       <svg
                            viewBox="0 0 227 493"
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-auto h-full"
                            style={{ maxHeight: '95%', maxWidth: '95%' }}
                        >
                            <path
                                d="M62.618,492.333C62.618,492.333,2,414.333,2,339.833S29.118,162.333,29.118,162.333l13.5-35.5,1-39-16-16,11-14,22-13,10,4,20-11,2,5s10.5-24.5,10.5-24.5l14-12,23,5,10-14,14,5,12-7,10,3,10.5-11.5,15,4,2-5,10,2,11-13,10.382,10.667,11.5,9.5,0,0-16.5,41-5,32,13,22s2,21,2,21l-10,33-14,42-2,30,12,33,18,33,10,23v34l-11,22-12,32-22,33-16,18-13,20Z"
                                className="fill-rose-200 stroke-rose-300"
                                strokeWidth="2"
                            />
                        </svg>
                    </div>

                    {wineries.map((winery, index) => (
                        <button
                            key={winery.id}
                            className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ease-out ${isAnimated ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}
                            style={{ 
                                top: winery.position.top, 
                                left: winery.position.left,
                                transitionDelay: `${index * 100}ms`
                            }}
                            onClick={() => setSelectedWinery(winery)}
                            aria-label={`Seleccionar ${winery.name}`}
                        >
                            <div className={`w-4 h-4 rounded-full transition-all duration-300 border-2 border-white/50 shadow-lg ${selectedWinery?.id === winery.id ? 'bg-rose-600 scale-150 ring-4 ring-rose-600/50' : 'bg-rose-800'}`}></div>
                             <div className={`absolute -top-1 -left-1 w-6 h-6 rounded-full bg-rose-500 animate-ping opacity-75 ${selectedWinery?.id === winery.id ? 'block' : 'hidden'}`}></div>
                        </button>
                    ))}
                </div>
                <div className="w-full md:w-1/3">
                    <div className="bg-white rounded-lg shadow-lg p-6 h-full border border-rose-100 transition-all duration-500">
                        {selectedWinery ? (
                             <div className="opacity-100 transition-opacity duration-500">
                                <h3 className="text-2xl font-bold text-rose-900 mb-2">{selectedWinery.name}</h3>
                                <p className="font-semibold text-rose-700 mb-4">{selectedWinery.region}</p>
                                <p className="text-stone-600">{selectedWinery.description}</p>
                            </div>
                        ) : (
                            <div className="flex items-center justify-center h-full">
                                <p className="text-stone-500">Seleccione una bodega en el mapa.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InteractiveMap;
