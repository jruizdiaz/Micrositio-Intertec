
import React from 'react';
import { Briefcase, User, FlaskConical, ClipboardCheck } from 'lucide-react';

interface TeamMember {
    role: string;
    names: string[];
    icon: React.ReactNode;
}

const team: TeamMember[] = [
    { role: 'PM (Project Manager)', names: ['P. Rulez'], icon: <Briefcase className="w-6 h-6 text-rose-800" /> },
    { role: 'M (Marketing)', names: ['M. Osorio', 'I. Perez'], icon: <User className="w-6 h-6 text-rose-800" /> },
    { role: 'Lab (Laboratorio)', names: ['G. Giles', 'A. Chéver', 'F. Samurio'], icon: <FlaskConical className="w-6 h-6 text-rose-800" /> },
    { role: 'TA (Technical Assistance)', names: ['T. Biers', 'J. Buffet', 'C. Castellano'], icon: <ClipboardCheck className="w-6 h-6 text-rose-800" /> },
];

const Team: React.FC = () => {
    return (
        <div>
            <h2 className="text-3xl font-bold text-rose-900 mb-2 text-center">Equipo del Proyecto</h2>
            <p className="text-center text-stone-600 mb-8 max-w-2xl mx-auto">Conozca a los profesionales detrás de este proyecto, un grupo multidisciplinario dedicado a la innovación en el mundo del vino.</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {team.map((member) => (
                    <div key={member.role} className="bg-white rounded-lg shadow-md p-6 text-center transform hover:-translate-y-1 transition-transform duration-300 border border-rose-100 flex flex-col items-center">
                        <div className="bg-rose-100 p-4 rounded-full mb-4">
                            {member.icon}
                        </div>
                        <h3 className="text-lg font-bold text-rose-900 mb-2">{member.role}</h3>
                        <ul className="text-stone-600 space-y-1">
                            {member.names.map(name => <li key={name}>{name}</li>)}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Team;
