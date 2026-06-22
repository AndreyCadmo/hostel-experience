import React from 'react';
import { pousadaInfo } from '../config/PousadaData';

export default function Footer() {
    return (
        <footer className="bg-stone-950 text-stone-400 py-12 px-4 border-t border-stone-900">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
                <div>
                    <p className="text-stone-200 font-bold text-sm uppercase tracking-wider">{pousadaInfo.nome} {pousadaInfo.tipo}</p>
                    <p className="text-xs text-stone-500 mt-1">© 2026 - Todos os direitos reservados.</p>
                </div>
                <div className="bg-stone-900 border border-stone-800 p-4 rounded-xl max-w-sm">
                    <p className="text-[10px] text-stone-500 uppercase tracking-widest font-bold mb-1">Demonstração de Software</p>
                    <p className="text-xs text-stone-400">
                        Desenvolvido por <span className="text-cyan-400 font-semibold"><a href="https://andreycadmo.dev.br" target="_blank" rel="noopener noreferrer">Andrey Cadmo</a></span>. Esta é uma estrutura customizável para hotéis e pousadas aumentarem suas vendas diretas.
                    </p>
                </div>
            </div>
        </footer>
    );
}