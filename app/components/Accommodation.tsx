import React from 'react';
import { acomodacoes, pousadaInfo } from '../config/PousadaData';

export default function Accomodation() {
    return (
        <section id="acomodacoes" className="bg-stone-100 border-y border-stone-200 py-20 px-4">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-2xl md:text-3xl font-extrabold text-stone-900 tracking-tight">Nossas Acomodações</h2>
                    <p className="text-stone-500 mt-2">Escolha a opção ideal para o seu perfil e clique para fazer sua cotação.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {acomodacoes.map((quarto) => (
                        <div key={quarto.id} className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-sm flex flex-col justify-between hover:scale-[1.01] transition-all">
                            <div>
                                <div className="h-48 w-full overflow-hidden relative bg-stone-200">
                                    <img src={quarto.imagem} alt={quarto.titulo} className="w-full h-full object-cover" />
                                </div>
                                <div className="p-6">
                                    <h3 className="font-extrabold text-lg text-stone-900 mb-2">{quarto.titulo}</h3>
                                    <p className="text-stone-500 text-sm mb-4 leading-relaxed">{quarto.desc}</p>
                                    <div className="flex flex-wrap gap-1.5 mb-4">
                                        {quarto.tags.map((tag, idx) => (
                                            <span key={idx} className="bg-stone-100 text-stone-600 text-[11px] font-medium px-2.5 py-1 rounded-md">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <div className="p-6 pt-0">
                                <a
                                    href={`https://wa.me/${pousadaInfo.whatsapp}?text=Olá!+Gostaria+de+consultar+a+disponibilidade+e+valores+para+a+*${encodeURIComponent(quarto.titulo)}*+para+o+meu+período+de+viagem.`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full bg-cyan-900 hover:bg-cyan-950 text-white text-center block py-2.5 rounded-xl font-bold text-sm transition-all shadow-md"
                                >
                                    Consultar Disponibilidade
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}