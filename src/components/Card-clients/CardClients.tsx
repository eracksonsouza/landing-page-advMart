'use client';

import { useEffect, useRef, useState } from "react";

interface StatCardProps {
  value: number;
  suffix?: string;
  title: string;
  description: string;
  duration?: number;
}

interface CardClientsProps {
  stats?: StatCardProps[];
}

const defaultStats: StatCardProps[] = [
  {
    value: 800,
    suffix: '+',
    title: 'Clientes Atendidos',
    description: 'Confiança e excelência em cada caso'
  },
  {
    value: 200,
    suffix: '+',
    title: 'Processos Vencidos',
    description: 'Vitórias conquistadas para nossos clientes'
  },
  {
    value: 700,
    suffix: '+',
    title: 'Ações Jurídicas',
    description: 'Experiência em diversas áreas do direito'
  },
  {
    value: 150,
    suffix: '+',
    title: 'Pareceres Jurídicos',
    description: 'Consultoria especializada e assertiva'
  }
];

const StatCard = ({ value, suffix = '', title, description, duration = 2000 }: StatCardProps) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number | null = null;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * value));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [isVisible, value, duration]);

  return (
    <div
      ref={cardRef}
      className="flex flex-col items-center justify-center p-6 text-center transform transition-all duration-300 hover:scale-105"
    >
      <div className="mb-3">
        <h3 className="text-5xl md:text-6xl font-bold text-white mb-1">
          {count}{suffix}
        </h3>
        <div className="h-1 w-16 bg-gradient-to-r from-blue-400 to-blue-600 mx-auto rounded-full"></div>
      </div>
      <h4 className="text-lg md:text-xl font-semibold text-white mb-2">
        {title}
      </h4>
      <p className="text-sm text-gray-300 max-w-xs">
        {description}
      </p>
    </div>
  );
};

const CardClient = ({ stats = defaultStats }: CardClientsProps) => {
  return (
    <section className="w-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Números que Falam por Si
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Nossa experiência e dedicação traduzida em resultados concretos
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-4">
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              value={stat.value}
              suffix={stat.suffix}
              title={stat.title}
              description={stat.description}
              duration={stat.duration}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CardClient;