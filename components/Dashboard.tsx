
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

const productionData = [
    { region: 'Mendoza', Malbec: 4000, 'Cab. Sauvignon': 2400, Bonarda: 1800 },
    { region: 'San Juan', Malbec: 3000, 'Cab. Sauvignon': 1398, Bonarda: 2210 },
    { region: 'La Rioja', Malbec: 2000, 'Cab. Sauvignon': 3800, Bonarda: 1500 },
    { region: 'Salta', Malbec: 2780, 'Cab. Sauvignon': 3908, Bonarda: 2000 },
    { region: 'Patagonia', Malbec: 1890, 'Cab. Sauvignon': 4800, Bonarda: 2181 },
];

const exportData = [
    { month: 'Ene', '2024': 2.4, '2025': 2.8 },
    { month: 'Feb', '2024': 2.2, '2025': 3.1 },
    { month: 'Mar', '2024': 2.9, '2025': 3.5 },
    { month: 'Abr', '2024': 3.1, '2025': 3.9 },
    { month: 'May', '2024': 3.5, '2025': 4.2 },
    { month: 'Jun', '2024': 3.2, '2025': 4.5 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white/80 backdrop-blur-sm p-3 rounded-lg shadow-lg border border-rose-200">
                <p className="font-bold text-rose-900">{label}</p>
                {payload.map((p: any) => (
                    <p key={p.name} style={{ color: p.color }} className="text-sm">
                        {`${p.name}: ${p.value.toLocaleString()}${p.unit || ''}`}
                    </p>
                ))}
            </div>
        );
    }
    return null;
};

const Dashboard: React.FC = () => {
    return (
        <div>
            <h2 className="text-3xl font-bold text-rose-900 mb-2 text-center">Dashboards Interactivos</h2>
            <p className="text-center text-stone-600 mb-8 max-w-2xl mx-auto">Visualización de datos clave sobre la producción y exportación, reflejando el dinamismo del mercado vitivinícola.</p>

            <div className="grid grid-cols-1 lg:grid-cols-1 gap-8">
                <div className="bg-white rounded-lg shadow-lg p-6 border border-rose-100">
                    <h3 className="text-xl font-bold text-rose-900 mb-4">Producción por Región (Toneladas)</h3>
                    <div style={{ width: '100%', height: 400 }}>
                        <ResponsiveContainer>
                            <BarChart data={productionData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#fecdd3" />
                                <XAxis dataKey="region" stroke="#8884d8" />
                                <YAxis />
                                <Tooltip content={<CustomTooltip />} />
                                <Legend />
                                <Bar dataKey="Malbec" fill="#8c2d2d" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="Cab. Sauvignon" fill="#c55353" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="Bonarda" fill="#f7a3a3" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-lg p-6 border border-rose-100">
                    <h3 className="text-xl font-bold text-rose-900 mb-4">Tendencia de Exportación (Millones USD)</h3>
                     <div style={{ width: '100%', height: 400 }}>
                        <ResponsiveContainer>
                            <LineChart data={exportData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#fecdd3" />
                                <XAxis dataKey="month" />
                                <YAxis />
                                <Tooltip content={<CustomTooltip unit="M USD" />} />
                                <Legend />
                                <Line type="monotone" dataKey="2024" stroke="#8c2d2d" strokeWidth={2} activeDot={{ r: 8 }} />
                                <Line type="monotone" dataKey="2025" stroke="#c55353" strokeWidth={2} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
