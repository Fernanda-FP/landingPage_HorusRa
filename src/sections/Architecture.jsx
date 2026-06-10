// src/sections/Architecture.jsx
import { useState, useEffect } from 'react';
import chatMockup from '../assets/image_0c217e.png'; 
import lgpdMockup from '../assets/image_0c2120.png';  
import biMedico from '../assets/image_0c2103.png'; 
import bigestor from '../assets/bi_gestor.png';

export function Architecture() {
  const [showMedico, setShowMedico] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowMedico((prev) => !prev);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="arquitetura" className="w-full py-24 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Cabeçalho da Seção */}
        <div className="text-center max-w-4xl mx-auto mb-24">
          <span className="text-golden font-bold tracking-widest uppercase text-xs">A Plataforma</span>
          <h2 className="font-logo text-4xl md:text-5xl text-dark-plum mt-4 mb-6">Inteligência Aplicada à Saúde Corporativa</h2>
          <p className="text-gray-600 text-lg font-light leading-relaxed">
            Um ecossistema desenhado para a precisão clínica e a eficácia estratégica, estruturado em camadas independentes para garantir sigilo, conformidade e governança de dados.
          </p>
        </div>

        {/* 1. Questionários*/}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-32">
          <div className="order-2 lg:order-1 lg:col-span-5 flex flex-col gap-6">
            <h3 className="font-logo text-3xl text-dark-plum">Validação Clínica e Científica</h3>
            <p className="text-gray-600 font-light leading-relaxed">
              Utilizamos instrumentos de referência international previamente cadastrados e consolidados, como <strong>DASS-21, PHQ-9 e Escala de Sono MOS</strong>. Estes questionários formam a base analítica do sistema, garantindo métricas rigorosas sem a necessidade de diagnósticos manuais durante a coleta.
            </p>
          </div>
          <div className="order-1 lg:order-2 lg:col-span-7 w-full">
            <img 
              src={lgpdMockup} 
              alt="Questionários validados" 
              className="w-full h-auto rounded-lg shadow-2xl border border-gray-100/70 object-contain" 
            />
          </div>
        </div>

        {/* 2. Assistente Hórus */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-32">
          <div className="order-1 lg:col-span-7 w-full">
            <img 
              src={chatMockup} 
              alt="Assistente Hórus" 
              className="w-full h-auto rounded-lg shadow-2xl border border-gray-100/70 object-contain" 
            />
          </div>
          <div className="order-2 lg:col-span-5 flex flex-col gap-6 lg:pl-6">
            <h3 className="font-logo text-3xl text-dark-plum">Assistente Hórus</h3>
            <p className="text-gray-600 font-light leading-relaxed">
              O Assistente Hórus atua como um facilitador na jornada do colaborador. Sua funcionalidade é estritamente de <strong>orientação e acolhimento</strong>, oferecendo suporte informativo sem realizar diagnósticos ou intervenções clínicas privativas de profissionais de saúde, respeitando o limite ético da tecnologia.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1 lg:col-span-5 flex flex-col gap-6">
            <h3 className="font-logo text-3xl text-dark-plum">Governança para Saúde e Gestão</h3>
            <p className="text-gray-600 font-light leading-relaxed">
              A plataforma adota uma estrutura de inteligência em camadas, separando a visão estratégica da gestão da análise clínica especializada. Enquanto o BI Gerencial fornece indicadores agregados por área e setor, o BI Clínico mantém acesso controlado aos dados individualizados, garantindo conformidade com a LGPD e confidencialidade das informações.
            </p>
            <div className="flex gap-2 mt-2">
              <span className={`text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full transition-all duration-500 ${!showMedico ? 'bg-purple-100 text-dark-plum border border-purple-200 shadow-sm' : 'bg-gray-50 text-gray-400'}`}>
                Visão Gestor
              </span>
              <span className={`text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full transition-all duration-500 ${showMedico ? 'bg-purple-100 text-dark-plum border border-purple-200 shadow-sm' : 'bg-gray-50 text-gray-400'}`}>
                Visão Médico
              </span>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-7 w-full relative overflow-hidden rounded-lg shadow-2xl border border-gray-100/70 bg-white">
            
            <img 
              src={bigestor} 
              alt="BI do Gestor" 
              className={`relative w-full h-auto object-contain transition-opacity duration-600 ${!showMedico ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
            />
            

            <img 
              src={biMedico} 
              alt="BI do Médico" 
              className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-600 ${showMedico ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
            />
          </div>
        </div>

      </div>
    </section>
  );
}