// src/components/Header.jsx
import logoImg from '../assets/logo_horus.png';

export function Header() {
  return (
    <header className="w-full h-24 bg-white/90 backdrop-blur-md border-b border-gray-100 flex items-center fixed top-0 z-50 transition-all">
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        

        <a href="#arquitetura" className="flex items-center gap-4 cursor-pointer hover:opacity-80 transition-opacity">
          <img 
            src={logoImg} 
            alt="Logo Hórus-Rá" 
            className="w-56 h-auto object-contain" 
          />
        </a>
        
    

        <a href="#contato" className="hidden md:block text-sm font-semibold text-dark-plum border-b-2 border-transparent hover:border-golden pb-1 transition-all">
          Entre em contato
        </a>
      </div>
    </header>
  );
}