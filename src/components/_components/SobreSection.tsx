import Image from "next/image";
import videoAbout from "@/../../public/images/video-about.jpg";
import SvgPlay from "@/../public/images/Group.png";

export default function SobreSection() {
  const CheckIcon = () => (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
    >
      <circle cx="12" cy="12" r="11" stroke="#C9A063" strokeWidth="2" />
      <path
        d="M7 12L10.5 15.5L17 9"
        stroke="#C9A063"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  return (
    <section
      id="sobre"
      className="relative min-h-screen bg-[#1a1a1a] overflow-hidden"
    >
      <div className="absolute inset-0 bg-[url('/images/background-about.jpg')] bg-cover bg-center opacity-10" />

      <div className="relative z-10 container mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen">
          <div className="relative h-[600px] lg:h-[700px] rounded-lg overflow-hidden">
            <Image
              src={videoAbout}
              alt="Estátua da Justiça"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a1a] via-transparent to-transparent opacity-60" />

            <button
              className="absolute inset-0 m-auto w-20 h-20 md:w-24 md:h-24 flex items-center justify-center bg-[#C9A063] rounded-full hover:bg-[#d4ae75] transition-all duration-300 hover:scale-110"
              aria-label="Reproduzir vídeo"
            >
              <Image src={SvgPlay} alt="Play Icon" width={48} height={48} />
            </button>
          </div>

          <div className="text-white space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Martinhago Advocacia e Consultoria
            </h2>

            <p className="text-gray-300 text-lg leading-relaxed">
              A Martinhago Advocacia é um escritório de advocacia especializado
              em garantir os direitos dos seus clientes com o máximo de
              eficiência e agilidade. Com atuação em todo o Brasil, nosso
              escritório já defendeu mais de 1.600 clientes injustiçados, sempre
              prezando por um atendimento humanizado e soluções jurídicas
              eficazes.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6">
              <li className="flex items-center gap-3">
                <CheckIcon />
                <span className="text-gray-200 text-base">
                  Atendimento Humanizado
                </span>
              </li>
              <li className="flex items-center gap-3">
                <CheckIcon />
                <span className="text-gray-200 text-base">
                  Alta Taxa de Sucesso
                </span>
              </li>
              <li className="flex items-center gap-3">
                <CheckIcon />
                <span className="text-gray-200 text-base">
                  Processos 100% Digitais
                </span>
              </li>
              <li className="flex items-center gap-3">
                <CheckIcon />
                <span className="text-gray-200 text-base">
                  Atuação Nacional
                </span>
              </li>
              <li className="flex items-center gap-3">
                <CheckIcon />
                <span className="text-gray-200 text-base">
                  Equipe Especializada
                </span>
              </li>
              <li className="flex items-center gap-3">
                <CheckIcon />
                <span className="text-gray-200 text-base">Suporte Ágil</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
