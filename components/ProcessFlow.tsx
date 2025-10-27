import React from 'react';
import { Leaf, Wind, Droplets, Hourglass, Bot } from 'lucide-react';

interface ProcessStep {
    id: number;
    title: string;
    description: string;
    details: string;
    icon: React.ReactNode;
}

const processSteps: ProcessStep[] = [
    {
        id: 1,
        title: 'Vendimia',
        description: 'Recolección de la uva en su punto óptimo de maduración.',
        details: 'Infografía: Calendario de cosecha por variedad. Video: Técnicas de recolección manual vs. mecánica.',
        icon: <Leaf className="w-8 h-8 text-rose-800" />,
    },
    {
        id: 2,
        title: 'Molienda y Prensado',
        description: 'Extracción del mosto de las uvas recién cosechadas.',
        details: 'Notas: Control de temperatura para preservar aromas. Cuello de botella: capacidad de las prensas en picos de cosecha.',
        icon: <Wind className="w-8 h-8 text-rose-800" />,
    },
    {
        id: 3,
        title: 'Fermentación',
        description: 'Transformación del azúcar del mosto en alcohol por levaduras.',
        details: 'Infografía: Diferencias entre fermentación en acero inoxidable y barrica de roble.',
        icon: <Droplets className="w-8 h-8 text-rose-800" />,
    },
    {
        id: 4,
        title: 'Maduración y Añejamiento',
        description: 'El vino evoluciona y desarrolla complejidad en barricas o tanques.',
        details: 'Video: El arte del "blending" por el enólogo. Cuello de botella: disponibilidad de barricas de alta calidad.',
        icon: <Hourglass className="w-8 h-8 text-rose-800" />,
    },
    {
        id: 5,
        title: 'Embotellado',
        description: 'El vino se prepara y se envasa para su distribución y consumo.',
        details: 'Notas: Importancia de la esterilidad en la línea de embotellado para evitar contaminación.',
        icon: <Bot className="w-8 h-8 text-rose-800" />,
    },
];

// FIX: Explicitly type Card as a React.FC to allow the use of the special `key` prop in lists.
const Card: React.FC<{ step: ProcessStep; isLast: boolean }> = ({ step, isLast }) => (
    <div className="flex items-start">
        <div className="flex flex-col items-center mr-4">
            <div className="bg-rose-200 rounded-full p-3 border-2 border-rose-300 shadow-sm">
                {step.icon}
            </div>
            {!isLast && <div className="w-px h-full bg-rose-300 my-2"></div>}
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 w-full transform hover:-translate-y-1 transition-transform duration-300 border border-rose-100">
            <h3 className="text-xl font-bold text-rose-900 mb-2">{step.title}</h3>
            <p className="text-stone-600 mb-4">{step.description}</p>
            <div className="bg-rose-50 border-l-4 border-rose-300 p-3 rounded-r-md">
                <p className="text-sm text-stone-700 font-medium italic">"{step.details}"</p>
            </div>
        </div>
    </div>
);


const ProcessFlow: React.FC = () => {
    return (
        <div>
            <h2 className="text-3xl font-bold text-rose-900 mb-2 text-center">Proceso Vitivinícola</h2>
            <p className="text-center text-stone-600 mb-8 max-w-2xl mx-auto">Desde la vid hasta la botella, cada etapa es crucial para definir la calidad y el carácter de nuestros vinos. A continuación se detallan las fases clave y sus particularidades.</p>
            <div className="space-y-8">
                {processSteps.map((step, index) => (
                    <Card key={step.id} step={step} isLast={index === processSteps.length - 1} />
                ))}
            </div>
        </div>
    );
};

export default ProcessFlow;
