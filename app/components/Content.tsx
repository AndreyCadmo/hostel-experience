import React from 'react';
import { Phone } from 'lucide-react';
import { pousadaInfo } from '../config/PousadaData';

export default function Content() {
    return (
        <section className="relative bg-stone-900 text-white py-24 md:py-32 px-4 overflow-hidden">
            <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center" />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/60 to-transparent" />

            <div className="relative max-w-3xl mx-auto text-center">
                <span className="text-cyan-400 uppercase tracking-widest text-xs font-bold bg-cyan-400/10 px-3 py-1 rounded-full border border-cyan-400/20">
                    {pousadaInfo.localizacao}
                </span>
                <h1 className="text-3xl md:text-5xl font-black tracking-tight text-stone-100 mt-4 mb-6 leading-tight">
                    {pousadaInfo.slogan}
                </h1>
                <p className="text-stone-300 text-base md:text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
                    {pousadaInfo.descricao}
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <a href="#acomodacoes" className="bg-white hover:bg-stone-100 text-stone-900 px-6 py-3 rounded-xl font-bold transition-all shadow-lg text-center">
                        Ver Acomodações
                    </a>
                    <a
                        href={`https://wa.me/${pousadaInfo.whatsapp}?text=Olá!+Quero+consultar+disponibilidade+de+tarifas.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg"
                    >
                        <Phone size={18} />
                        Conversar com Recepção
                    </a>
                </div>
            </div>
        </section>
    );
}