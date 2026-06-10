// src/sections/Contact.jsx
import logoImg from '../assets/logo_horus.png';
import logoAcdIdeias from '../assets/academia-de-ideias.png';

export function Contact() {
  return (
    <section id="contato" className="w-full pt-20 pb-10 bg-dark-plum border-t-4 border-golden">
      <div className="container mx-auto px-6 md:px-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-16">
          
          {/* Coluna da Esquerda */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-4">
              <img 
                src={logoImg} 
                alt="Logo Hórus-Rá" 
                className="w-60 h-auto object-contain brightness-0 invert" 
              />
            </div>
            
            <p className="text-gray-300 font-light leading-relaxed max-w-md">
              Entre em contato com a nossa direção executiva para conhecer o ecossistema e adequar sua organização às métricas de saúde e segurança do trabalho.
            </p>
            
            <div className="mt-4 pt-6 border-t border-white/10 w-max">
              <span className="text-xs font-bold tracking-widest text-golden uppercase mb-3 block">
                Desenvolvido por
              </span>

              <a href="https://academiadeideias.com.br/" target="_blank" rel="noopener noreferrer" className="block hover:opacity-80 transition-opacity">
                <img 
                  src={logoAcdIdeias} 
                  alt="Logo Academia de Ideias" 
                  className="w-48 h-auto object-contain brightness-0 invert" 
                />
              </a>
            </div>
          </div>

          {/* Coluna da Direita*/}
          <div className="flex flex-col gap-8 md:pl-16 md:border-l border-white/10">
            <h3 className="text-2xl font-logo text-white mb-2">Contato Institucional</h3>

            <a 
              href="mailto:alexandre.michalick@gmail.com" 
              className="flex items-center gap-5 text-gray-300 hover:text-golden transition-colors group"
            >
              <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors border 
              border-white/5 group-hover:border-golden/30">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 
                  19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
              </div>
              <div>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold mb-1">Direção Executiva</p>
                <p className="font-medium text-lg">alexandre.michalick@gmail.com</p>
              </div>
            </a>

            {/* Site */}
            <a 
              href="https://academiadeideias.com.br/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-5 text-gray-300 hover:text-golden transition-colors group"
            >
              <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors 
              border border-white/5 group-hover:border-golden/30">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9
                   9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path>
                </svg>
              </div>
              <div>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold mb-1">Portal Oficial</p>
                <p className="font-medium text-lg">academiadeideias.com.br</p>
              </div>
            </a>

            <a 
              href="https://horusra.com.br/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-5 text-gray-300 hover:text-golden transition-colors group"
            >
              <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors 
              border border-white/5 group-hover:border-golden/30">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9
                   9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path>
                </svg>
              </div>
              <div>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold mb-1">Plataforma Hórus - Rá</p>
                <p className="font-medium text-lg">horusra.com.br</p>
              </div>
            </a>

            {/* LinkedIn */}
            <a 
              href="https://br.linkedin.com/in/academiad/pt" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-5 text-gray-300 hover:text-golden transition-colors group"
            >
              <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-white/10 
              transition-colors border border-white/5 group-hover:border-golden/30">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11
                   19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 
                   12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </div>
              <div>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold mb-1">Conecte-se conosco</p>
                <p className="font-medium text-lg">LinkedIn</p>
              </div>
            </a>

          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 font-light">
          <p>Hórus-Rá © {new Date().getFullYear()}. Todos os direitos reservados.</p>
          <p>Conformidade em Gestão de Saúde Corporativa.</p>
        </div>

      </div>
    </section>
  );
}