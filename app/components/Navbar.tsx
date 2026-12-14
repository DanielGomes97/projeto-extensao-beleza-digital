"use client";

import { useState } from "react";
import { getWhatsAppUrl } from "../utils/whatsapp";

const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Sobre", href: "#sobre" },
  { label: "Galeria", href: "#galeria" },
  { label: "Contato", href: "#contato" },
];

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white border-b border-stone-200">
        <div className="max-w-5xl mx-auto px-5 h-16 flex items-center justify-between">
          {/* Marca / Logo */}
          <a href="#inicio" className="flex flex-col leading-none">
            <span className="text-lg font-semibold tracking-widest text-ink">
              IZABELA
            </span>
            <span className="text-[10px] tracking-[0.25em] text-terracotta uppercase mt-0.5">
              Estética
            </span>
          </a>

          {/* Navegação Desktop */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-ink hover:text-terracotta transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-terracotta hover:bg-terracotta-dark text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            >
              Entre em contato
            </a>
          </nav>

          {/* Botão Mobile */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            aria-label="Abrir menu"
            className="md:hidden p-2 text-ink hover:text-terracotta transition-colors cursor-pointer"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </header>

      {/* Menu Mobile fora do <header> */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div className="w-64 bg-terracotta text-white h-full flex flex-col justify-between p-6 shadow-2xl">
            <div>
              <div className="flex justify-end pb-4 border-b border-white/25">
                <button
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                  aria-label="Fechar menu"
                  className="p-1 text-white/90 hover:text-white cursor-pointer"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              <nav className="mt-8 flex flex-col items-center gap-5">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-lg font-normal text-white hover:text-white/80 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMenuOpen(false)}
                  className="mt-3 w-full text-center bg-white text-terracotta font-medium text-sm py-2.5 px-4 rounded-lg shadow-sm hover:bg-stone-50 transition-colors"
                >
                  Entre em contato
                </a>
              </nav>
            </div>

            {/*<p className="text-center text-xs text-white/80">Versão 1.0</p> */}
          </div>

          <div
            onClick={() => setIsMenuOpen(false)}
            className="flex-1 bg-black/40"
          />
        </div>
      )}
    </>
  );
}