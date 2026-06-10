
import heroImage from '../assets/hero-biometria.webp'; 
import imgTech from '../assets/vertical.avif'; 
import imgHuman from '../assets/Futuristic-and-technological-s.jpg';  
import imgApp from '../assets/hero-biometria.webp'; 

export function Hero() {
  return (
    <section className="relative w-full pt-32 pb-20 bg-white overflow-hidden bg-cyber-pattern animate-matrix">
      
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">

        {/* LADO ESQUERDO: Texto e CTA */}
        <div className="flex flex-col gap-8 max-w-2xl relative">
          
          <div className="absolute -top-10 -left-10 w-96 h-96 bg-deep-lilac opacity-10 rounded-full mix-blend-screen filter blur-3xl -z-10"></div>
          <div className="absolute top-20 left-40 w-96 h-96 bg-light-gold opacity-10 rounded-full mix-blend-screen filter blur-3xl -z-10"></div>

          <div className="flex items-center gap-3">
            <span className="w-12 h-[2px] bg-golden relative overflow-hidden">
              <span className="absolute inset-0 bg-white/50 w-full h-full animate-scan-tech"></span>
            </span>
            <span className="uppercase tracking-widest text-xs font-bold text-dark-plum/70">
              SISTEMA INTEGRADO DE PREVENÇÃO
            </span>
          </div>
          
          <h1 className="font-logo text-5xl md:text-6xl tracking-tight leading-[1.2] text-transparent bg-clip-text bg-gradient-to-r from-dark-plum via-dark-plum to-golden">
            Inteligência Preditiva<br/>
            e People Analytics.
          </h1>
          
          <p className="font-sans text-lg text-gray-600 leading-relaxed font-light">
            Ciência e tecnologia a serviço do bem-estar corporativo. 
          </p>
          
          <div className="pt-4">
            <a href="#problema" className="inline-flex items-center gap-3 text-dark-plum font-medium hover:text-golden transition-colors group">
              Explorar a arquitetura do sistema
              <span className="transform group-hover:translate-y-1 transition-transform">↓</span>
            </a>
          </div>
        </div>

        {/* LADO DIREITO: Mosaico Asimétrico (Bento Box) */}
        <div className="relative w-full h-[550px] flex justify-center items-center group">
          
          {/* Brilho de Fundo Cyan Tech */}
          <div className="absolute inset-0 flex justify-center items-center -z-10 opacity-60 group-hover:opacity-80 transition-opacity">
            <div className="w-[450px] h-[450px] bg-gradient-to-tr from-tech-cyan/20 via-deep-lilac/10 to-transparent rounded-full blur-3xl animate-pulse-cyan"></div>
          </div>
          
          {/* Grid do Mosaico */}
          <div className="grid grid-cols-2 gap-4 w-full max-w-[550px] h-[450px] relative z-10">
            
            {/* Imagem Principal (Esquerda - Ocupa 2 linhas) */}
            <div className="row-span-2 overflow-hidden rounded-2xl shadow-xl border border-gray-100 group-hover:-translate-y-2 transition-transform duration-500">
              <img 
                src={imgTech} 
                alt="Tecnologia Biométrica" 
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" 
              />
            </div>

            {/* Imagem Secundária (Direita Topo) */}
            <div className="overflow-hidden rounded-2xl shadow-xl border border-gray-100 group-hover:translate-x-2 transition-transform duration-500 delay-75">
              <img 
                src={imgHuman} 
                alt="Mapeamento Facial" 
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" 
              />
            </div>

            {/* Imagem Terciária (Direita Base) */}
            <div className="overflow-hidden rounded-2xl shadow-xl border border-gray-100 group-hover:translate-y-2 transition-transform duration-500 delay-150">
              <img 
                src={imgApp} 
                alt="Aplicação Prática" 
                className="w-full h-full object-cover object-top hover:scale-110 transition-transform duration-700" 
              />
            </div>

            {/* Detalhes de HUD nos cantos do Mosaico */}
            <div className="absolute -top-4 -left-4 w-6 h-6 border-t-2 border-l-2 border-tech-cyan z-20 transition-all group-hover:-top-6 group-hover:-left-6"></div>
            <div className="absolute -bottom-4 -right-4 w-6 h-6 border-b-2 border-r-2 border-tech-cyan z-20 transition-all group-hover:-bottom-6 group-hover:-right-6"></div>
          </div>

        </div>
      </div>
    </section>
  );
}