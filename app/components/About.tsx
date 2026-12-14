import type { ReactNode } from "react";

interface Pillar {
  id: number;
  title: string;
  description: string;
  icon: ReactNode;
}

const pillars: Pillar[] = [
  {
    id: 1,
    title: "Atendimento Humanizado",
    description: "Protocolos exclusivos e adaptados às suas necessidades.",
    icon: (
      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
        <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
      </svg>
    ),
  },
  {
    id: 2,
    title: "Biossegurança",
    description: "Ambientes e materiais rigorosamente higienizados e seguros.",
    icon: (
      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
    ),
  },
  {
    id: 3,
    title: "Resultados Naturais",
    description: "Foco em realçar a sua beleza sem exageros.",
    icon: (
      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
      </svg>
    ),
  },
];

export function About() {
  return (
    <section id="sobre" className="py-14 px-5">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-wide text-terracotta">
          Sobre Mim
        </h2>
        <p className="mt-1 text-sm text-muted">
          Paixão em cuidar da sua beleza e autoestima.
        </p>

        <p className="mt-5 text-sm sm:text-base text-ink/90 leading-relaxed max-w-2xl mx-auto font-medium">
          Sou especialista em estética e saúde da pele, dedicada a entregar
          tratamentos personalizados que destacam a sua beleza natural. O meu
          foco é oferecer um atendimento humanizado, seguro e com técnicas
          modernas para que se sinta renovada e confiante em cada sessão.
        </p>

        <div className="mt-9 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          {pillars.map((pillar) => (
            <div
              key={pillar.id}
              className="rounded-2xl border border-stone-200/90 bg-white p-5 flex flex-col items-center text-center shadow-2xs"
            >
              <h3 className="text-sm font-bold text-ink">{pillar.title}</h3>
              <div className="my-3 text-terracotta">{pillar.icon}</div>
              <p className="text-xs text-muted leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}