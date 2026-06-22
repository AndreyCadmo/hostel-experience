import React from 'react';
import { diferenciais } from '../config/PousadaData';

export default function Differential() {
    return (
        <section className="max-w-6xl mx-auto px-4 py-20">
            <div className="text-center mb-16">
                <h2 className="text-2xl md:text-3xl font-extrabold text-stone-900 tracking-tight">O que oferecemos para sua estadia</h2>
                <p className="text-stone-500 mt-2">Tudo planejado para o seu descanso e máxima experiência.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                {diferenciais.map((item, index) => (
                    <div key={index} className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm hover:shadow-md transition-all flex gap-4 items-start">
                        <div className="p-3 bg-cyan-50 border border-cyan-100 text-cyan-700 rounded-xl shrink-0">
                            {item.icon}
                        </div>
                        <div>
                            <h3 className="font-bold text-stone-900 mb-1">{item.titulo}</h3>
                            <p className="text-stone-500 text-sm leading-relaxed">{item.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}