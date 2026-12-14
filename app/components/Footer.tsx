import { getWhatsAppUrl } from "../utils/whatsapp";

export function Footer() {
  return (
    <footer id="contato" className="bg-white border-t border-stone-100">
      <div className="max-w-4xl mx-auto py-12 px-5 text-center">
        <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-wide text-terracotta">
          Entre em Contato
        </h2>
        <p className="mt-1.5 text-sm text-muted">
          Agende sua avaliação ou tire suas dúvidas diretamente comigo.
        </p>

        <div className="mt-6 flex items-center justify-center gap-4">
          {/*<a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook Izabela Estética"
            className="w-11 h-11 rounded-xl bg-stone-500 hover:bg-terracotta text-white flex items-center justify-center transition-colors shadow-xs"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M13.5 9H16V6h-2.5C11.57 6 10 7.57 10 9.5V12H8v3h2v6h3v-6h2.25l.75-3H13V9.5c0-.28.22-.5.5-.5z" />
            </svg>
          </a>*/}

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Izabela Estética"
            className="w-11 h-11 rounded-xl bg-terracotta hover:bg-terracotta-dark text-white flex items-center justify-center transition-colors shadow-xs"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3s.75-2.13 1.01-2.42c.27-.29.58-.36.78-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.83 2.02.9 2.17.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.12.58.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.44.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.69-.17 1.37z" />
            </svg>
          </a>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram Izabela Estética"
            className="w-11 h-11 rounded-xl bg-stone-500 hover:bg-terracotta text-white flex items-center justify-center transition-colors shadow-xs"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <rect width="18" height="18" x="3" y="3" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
            </svg>
          </a>
        </div>
      </div>

      <div className="bg-terracotta text-white py-5 px-5 text-center text-xs leading-relaxed">
        <p className="font-medium">
            © 2026 - Izabela Coimbra - CNPJ 55.714.932/0001-98
        </p>
        <p className="text-white/90">
            Todos os direitos reservados. Desenvolvido por{" "}
            <span className="font-bold">
                <a
                    href="https://github.com/DanielGomes97"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Github do desenvolvedor"
                    //className="w-11 h-11 rounded-xl bg-stone-500 hover:bg-terracotta text-white flex items-center justify-center transition-colors shadow-xs"
                >
                Luis Daniel
                </a>
            </span>
        </p>
      </div>
    </footer>
  );
}