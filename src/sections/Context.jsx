// src/sections/Context.jsx
export function Context() {
  return (
    <section id="problema" className="w-full py-24 bg-dark-plum text-white">
  {/* Ajustamos o container para 'max-w-7xl' para dar largura, ou removemos o container para largura total */}
  <div className="container mx-auto px-6 md:px-12">
    
    {/* Removi a classe 'max-w-3xl' para o texto expandir */}
    <div className="mb-16">
      <h2 className="font-logo text-4xl md:text-5xl text-white mb-6">
        O impacto invisível na cadeia produtiva
      </h2>
      {/* Ajustei o parágrafo para ter uma largura máxima maior ou permitir que ele flua */}
      <p className="text-gray-300 font-light text-lg leading-relaxed max-w-4xl">
        A ausência de ferramentas científicas para o controle de riscos psicossociais expõe as organizações a passivos severos e compromete a capacidade técnica das equipes.
      </p>
    </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-white/20 pt-16">
          
          {/* Card 1: OMS */}
          <div className="flex flex-col gap-4 h-full">
            <span className="text-golden font-logo text-5xl">US$ 1 Tri</span>
            <h3 className="text-xl font-medium tracking-wide">Perda Econômica Global</h3>
            <p className="text-sm text-gray-400 font-light leading-relaxed">
              Dados da OMS indicam que transtornos como depressão e ansiedade causam essa perda anual à economia global por redução da capacidade operacional.
            </p>
            <a 
              href="https://www.who.int/news-room/fact-sheets/detail/mental-health-at-work" 
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-auto pt-2 text-xs font-medium text-white/40 hover:text-golden transition-colors w-max flex items-center gap-1"
            >
              Fonte: Diretrizes OMS <span className="text-[10px]">↗</span>
            </a>
          </div>

            <div className="flex flex-col gap-4 h-full">
              <span className="text-golden font-logo text-5xl">51,9%</span>
              <h3 className="text-xl font-medium tracking-wide">Prevalência do Presenteísmo</h3>
              <p className="text-sm text-gray-400 font-light leading-relaxed">
                Estudos recentes em organizações brasileiras indicam que a maioria dos gestores apresenta comportamento presenteísta, com quase metade desse grupo relatando queda direta no desempenho laboral e produtividade.
              </p>
              <a 
                href="https://bdtd.uftm.edu.br/handle/123456789/1073" 
                target="_blank" 
                rel="noopener noreferrer"
                className="mt-auto pt-2 text-xs font-medium text-white/40 hover:text-golden transition-colors w-max flex items-center gap-1"
              >
                Fonte: Estudo (UFTM) <span className="text-[10px]">↗</span>
              </a>
            </div>

          <div className="flex flex-col gap-4 h-full">
            <span className="text-golden font-logo text-5xl">NR-1</span>
            <h3 className="text-xl font-medium tracking-wide">Adequação Regulatória</h3>
            <p className="text-sm text-gray-400 font-light leading-relaxed">
              A Norma Regulamentadora 1 exige a incorporação formal dos riscos psicossociais no PGR. A falta de métricas gera autuações fiscais retroativas.
            </p>
            <a 
              href="https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/nr-1" 
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-auto pt-2 text-xs font-medium text-white/40 hover:text-golden transition-colors w-max flex items-center gap-1"
            >
              Fonte: Governo Federal (MTE) <span className="text-[10px]">↗</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}