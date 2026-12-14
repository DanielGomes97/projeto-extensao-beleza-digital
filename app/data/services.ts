export interface ServiceItem {
    id: number;
    title: string;
    description: string;
    image: string;
}

export const services: ServiceItem[] = [
    {
        id: 1,
        title: "Limpeza de Pele",
        description: "Remoção profunda de cravos e impurezas. Desobstrui os pores e devolve o viço e a luminosidade natural da pele.",
        image: "/images/servico-limpeza.jpg",
    },
    {
        id: 2,
        title: "Massagem Relaxante",
        description:
        "Alívio imediato do estresse e da tensão muscular com movimentos suaves e óleos essenciais.",
        image: "/images/servico-massagem.jpg", //"/images/servico-placeholder.jpg",
    },
    {
        id: 3,
        title: "Drenagem Linfática",
        description:
        "Reduz o inchaço e a retenção de líquidos, estimulando a circulação e a eliminação de toxinas.",
        image: "/images/servico-drenagem.jpg", //"/images/servico-placeholder.jpg",
    },
    {
        id: 4,
        title: "Peeling Facial",
        description:
        "Renovação celular que ajuda a clarear manchas, suavizar linhas finas e uniformizar a textura da pele.",
        image: "/images/servico-limpeza-facial.jpg", //"/images/servico-placeholder.jpg",
    },
];