import React from 'react';
import { Compass, Waves, Coffee, ShieldCheck, Wifi, PawPrint } from 'lucide-react';

export const pousadaInfo = {
    nome: "Vila do Sol",
    tipo: "Hostel & Pousada",
    slogan: "A sua melhor temporada na Baixada Santista começa aqui.",
    descricao: "Conforto, tranquilidade e a vibe que você procura a poucos metros da praia. Perfeito para relaxar, conectar-se com a natureza ou fazer home office com o pé na areia.",
    whatsapp: "551300000000",
    localizacao: "Itanhaém, SP - Cibratel"
};

export const diferenciais = [
    { icon: <Coffee className="w-6 h-6" />, titulo: "Café da Manhã Incluso", desc: "Sabor caseiro para começar bem o dia." },
    { icon: <Waves className="w-6 h-6" />, titulo: "Piscina Climatizada", desc: "Lazer garantido em qualquer estação." },
    { icon: <Compass className="w-6 h-6" />, titulo: "Perto da Praia", desc: "Apenas 50 metros do mar." },
    { icon: <Wifi className="w-6 h-6" />, titulo: "Wi-Fi de Alta Velocidade", desc: "Estrutura pronta para o seu home office." },
    { icon: <PawPrint className="w-6 h-6" />, titulo: "Pet Friendly", desc: "Seu melhor amigo é super bem-vindo." },
    { icon: <ShieldCheck className="w-6 h-6" />, titulo: "Ambiente Seguro", desc: "Monitoramento 24h e estacionamento." },
];

export const acomodacoes = [
    {
        id: "suite-premium",
        titulo: "Suíte Casal Premium",
        desc: "O equilíbrio perfeito entre privacidade e conforto. Ideal para casais.",
        tags: ["Cama Queen", "Ar-Condicionado", "Frigobar", "Smart TV"],
        imagem: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "quarto-coletivo",
        titulo: "Quarto Compartilhado",
        desc: "Perfeito para mochileiros e surfistas que querem conectar com viajantes do mundo todo.",
        tags: ["Lockers Individuais", "Tomadas Individuais", "Luminária de Leitura", "Wi-Fi"],
        imagem: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "chale-familia",
        titulo: "Chalé Família Confort",
        desc: "Espaço amplo para acomodar quem você ama com toda a estrutura necessária.",
        tags: ["Cozinha Compacta", "Espaço Integrado", "Varanda com Rede", "Ar-Condicionado"],
        imagem: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80"
    }
];