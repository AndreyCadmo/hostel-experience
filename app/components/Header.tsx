import React from 'react';
import { Phone } from 'lucide-react';
import { pousadaInfo } from '../config/PousadaData';


export default function Header() {
    return (
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
            <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
                <div className="flex flex-col">
                    <span className="font-bold text-xl tracking-tight text-cyan-900 uppercase">{pousadaInfo.nome}</span>
                    <span className="text-[10px] text-stone-500 uppercase tracking-widest -mt-1">{pousadaInfo.tipo}</span>
                </div>
                <a
                    href={`https://wa.me/${pousadaInfo.whatsapp}?text=Olá!+Gostaria+de+saber+mais+sobre+as+acomodações+e+disponibilidade.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 transition-all shadow-md"
                >
                    <Phone size={16} />
                    <span>Reservar Agora</span>
                </a>
            </div>
        </header>
    );
}