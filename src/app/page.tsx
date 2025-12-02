import CardClient from "@/components/Card-clients/CardClients";
import {
  SobreSection,
  SolucoesSection,
  ContatoSection,
} from "@/components/_components";

export default function HomePage() {
  return (
    <>
      {/* Hero Section com Video Background */}
      <section
        id="inicio"
        className="relative min-h-screen flex flex-col items-center justify-center text-white overflow-hidden"
      >
        {/* Video Background */}
        <div className="absolute inset-0 w-full h-full">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
            poster="/images/video-poster.jpg"
          >
            <source src="/videos/background-video.mp4" type="video/mp4" />
            <source src="/videos/background-video.webm" type="video/webm" />
          </video>

          {/* Overlay escuro para melhorar legibilidade */}
          <div className="absolute inset-0 bg-black/70"></div>
        </div>

        {/* Conteúdo Hero */}
        <div className="relative z-10 container mx-auto px-6 py-12 text-center max-w-4xl">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Somos Especializados Em Garantir O Seu Direito Com O Máximo De
            Eficiência.
          </h2>

          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Aqui você faz tudo com poucos cliques e de onde estiver,
            simplificando seu processo e garantindo agilidade em cada etapa.
          </p>

          <a
            href="#contato"
            className="inline-block bg-[#C3B382] hover:bg-[#b5a372] text-white px-8 py-3.5 rounded-md font-medium transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
          >
            Fale com um especialista
          </a>
        </div>
      </section>

      {/* Seção de Estatísticas */}
      <CardClient />

      {/* Seção Sobre */}
      <SobreSection />

      {/* Seção Soluções */}
      <SolucoesSection />


      {/* Seção Contato */}
      <ContatoSection />
    </>
  );
}
