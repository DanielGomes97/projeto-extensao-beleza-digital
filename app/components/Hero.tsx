import Image from "next/image";
import { getWhatsAppUrl } from "../utils/whatsapp";

export function Hero() {
  return (
    <section id="inicio" className="bg-white pt-8 pb-14 md:py-16 px-5">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-12">
        <div className="w-full max-w-sm md:max-w-md md:order-2">
          <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl shadow-md border border-stone-100">
            <Image
              src="/images/background-ex.png"
              alt="Tratamento estético facial realizado pela especialista Izabela Coimbra"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 448px"
              className="object-cover"
            />
          </div>
        </div>

        <div className="w-full md:flex-1 text-center md:text-left md:order-1">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-ink leading-tight">
            Tratamentos estéticos onde{" "}
            <span className="text-terracotta">você precisa.</span>
          </h1>

          <p className="mt-4 text-sm sm:text-base text-muted max-w-md mx-auto md:mx-0 leading-relaxed">
            Atendimento estético profissional no local para spas, hotéis,
            empresas e domicílio no Rio de Janeiro.
          </p>

          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3 rounded-lg bg-terracotta hover:bg-terracotta-dark text-white text-sm font-medium shadow-sm transition-colors"
            >
              Agendar via WhatsApp
            </a>

            <a
              href="#servicos"
              className="w-full sm:w-auto px-6 py-3 rounded-lg border border-terracotta/50 text-terracotta hover:bg-terracotta/5 text-sm font-medium transition-colors"
            >
              Ver procedimentos
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}