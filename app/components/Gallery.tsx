import Image from "next/image";

const galleryPhotos = [
  {
    id: 1,
    src: "/images/service-ex.png",//"/images/servico-placeholder.jpg",
    alt: "Procedimento de limpeza de pele profunda",
  },
  {
    id: 2,
    src: "/images/service-ex.png",//"/images/servico-placeholder.jpg",
    alt: "Sessão de massagem relaxante facial",
  },
  {
    id: 3,
    src: "/images/service-ex.png",//"/images/servico-placeholder.jpg",
    alt: "Cuidados estéticos personalizados em domicílio",
  },
  {
    id: 4,
    src: "/images/service-ex.png",//"/images/servico-placeholder.jpg",
    alt: "Tratamento revitalizante para a pele",
  },
];

export function Gallery() {
  return (
    <section id="galeria" className="py-14 px-5 bg-stone-50/70">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-wide text-terracotta">
          Galeria
        </h2>
        <p className="mt-1.5 text-sm text-muted">
          Transformações reais e registros de quem já se cuidou conosco.
        </p>

        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          {galleryPhotos.map((photo) => (
            <div
              key={photo.id}
              className="relative aspect-4/3 overflow-hidden rounded-2xl border border-stone-200/80 bg-white p-1.5 shadow-2xs"
            >
              <div className="relative w-full h-full overflow-hidden rounded-xl">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}