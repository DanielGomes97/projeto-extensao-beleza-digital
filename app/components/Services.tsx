import Image from "next/image";
import { services } from "../data/services";
import { getWhatsAppUrl } from "../utils/whatsapp";

export function Services() {
  return (
    <section id="servicos" className="py-14 px-5 bg-stone-50/70">
      <div className="max-w-5xl mx-auto">
        {/* Cabeçalho da Seção */}
        <div className="text-center max-w-lg mx-auto">
          <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-wide text-terracotta">
            Nossos Serviços
          </h2>
          <p className="mt-1.5 text-sm text-muted">
            Cuidados especiais e tratamentos personalizados para a sua pele e bem-estar.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service) => (
            <article
              key={service.id}
              className="bg-white rounded-2xl border border-stone-200/80 p-4 shadow-xs hover:shadow-md hover:border-terracotta/40 transition-all flex flex-col text-center"
            >
              <h3 className="text-base font-bold text-ink">{service.title}</h3>

              <div className="relative aspect-4/3 w-full my-3 overflow-hidden rounded-xl bg-stone-100">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>

              <p className="text-xs sm:text-sm text-muted leading-relaxed mb-4">
                {service.description}
              </p>
              
              <a
                href={getWhatsAppUrl(service.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto w-full py-3 px-3 rounded-lg bg-terracotta/80 hover:bg-terracotta text-white hover:text-white text-xs font-semibold transition-colors"
              >
                Agendar {service.title}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}