"use client";

import solucoesImage from "@/../public/images/solucoes-section.jpg";
import Image from "next/image";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const solucoes = [
  {
    id: 1,
    title: "Rescisões contratuais, e ações de indenização por danos.",
    image: solucoesImage,
  },
  {
    id: 2,
    title: "Defesa de direitos do consumidor e ações de indenização.",
    image: solucoesImage,
  },
  {
    id: 3,
    title: "Representação em processos judiciais e administrativos.",
    image: solucoesImage,
  },
  {
    id: 4,
    title: "Consultoria jurídica empresarial.",
    image: solucoesImage,
  },
  {
    id: 5,
    title: "Direito de família e sucessões.",
    image: solucoesImage,
  },
];

export default function SolucoesSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(3);
  
  // Detectar tamanho da tela
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setItemsPerPage(1); // Mobile: 1 card
      } else if (window.innerWidth < 1024) {
        setItemsPerPage(2); // Tablet: 2 cards
      } else {
        setItemsPerPage(3); // Desktop: 3 cards
      }
      setCurrentIndex(0); // Reset ao mudar tamanho
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, solucoes.length - itemsPerPage);

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  return (
    <section id="solucoes" className="min-h-screen bg-[#1a1a1a] py-12 md:py-20 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-12 md:mb-16">
          <div>
            <h3 className="text-[#C3B382] text-xs md:text-sm font-medium mb-3 md:mb-4 uppercase tracking-wider">
              Nossas soluções
            </h3>
            <h1 className="text-white text-2xl md:text-4xl lg:text-5xl font-bold leading-tight">
              Não Abra Mão Dos Seus Direitos, Nós Podemos Te Defender.
            </h1>
          </div>
          <div className="flex items-center">
            <p className="text-gray-300 text-sm md:text-base leading-relaxed">
              Oferecemos uma ampla gama de serviços jurídicos personalizados
              para atender suas necessidades específicas. Com nossa expertise e
              dedicação, garantimos uma abordagem eficiente e humanizada em
              todos os processos, proporcionando a você a tranquilidade e a
              justiça que merece. Seja qual for o seu problema, estamos prontos
              para encontrar a melhor solução.
            </p>
          </div>
        </div>

        <div className="relative mb-8 md:mb-12">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-4 z-10 bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed rounded-full p-2 md:p-3 transition-all"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-4 h-4 md:w-6 md:h-6 text-white" />
          </button>

          <div className="overflow-hidden px-1">
            <div
              className="flex gap-4 md:gap-6 transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${currentIndex * (100 / itemsPerPage)}%)`,
              }}
            >
              {solucoes.map((solucao) => (
                <div
                  key={solucao.id}
                  className="min-w-full md:min-w-[calc(50%-0.75rem)] lg:min-w-[calc(33.333%-1rem)] flex-shrink-0"
                >
                  <div className="relative h-[350px] md:h-[400px] rounded-lg overflow-hidden group">
                    <Image
                      src={solucao.image}
                      alt={solucao.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                    
                    <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                      <h3 className="text-white text-lg md:text-xl font-bold mb-3 md:mb-4 leading-tight">
                        {solucao.title}
                      </h3>
                      <button className="bg-[#C3B382] hover:bg-[#b5a372] text-white text-xs md:text-sm px-4 md:px-6 py-2 rounded-full transition-all inline-flex items-center gap-2">
                        Ver detalhes
                        <span>→</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Botão Próximo */}
          <button
            onClick={handleNext}
            disabled={currentIndex >= maxIndex}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-4 z-10 bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed rounded-full p-2 md:p-3 transition-all"
            aria-label="Próximo"
          >
            <ChevronRight className="w-4 h-4 md:w-6 md:h-6 text-white" />
          </button>
        </div>

        {/* Indicadores */}
        <div className="flex justify-center gap-2 mb-8 md:mb-12">
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 rounded-full transition-all ${
                currentIndex === index
                  ? "bg-[#C3B382] w-6 md:w-8"
                  : "bg-white/30 hover:bg-white/50 w-2"
              }`}
              aria-label={`Ir para slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Botão CTA */}
        <div className="flex justify-center">
          <button className="bg-[#C3B382] hover:bg-[#b5a372] text-white text-base md:text-lg px-8 md:px-12 py-3 md:py-4 rounded-full transition-all font-medium w-full md:w-auto">
            Fale com um especialista
          </button>
        </div>
      </div>
    </section>
  );
}