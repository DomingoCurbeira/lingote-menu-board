import { useState, useEffect } from 'react';
import { CATEGORIES, MENU_DATA } from '../data/menuData';

const MenuBoard = () => {
  const [catIndex, setCatIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [time, setTime] = useState(new Date());
  
  const INTERVAL_TIME = 15000; 

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCatIndex((prev) => (prev + 1) % CATEGORIES.length);
        setIsTransitioning(false);
      }, 800);
    }, INTERVAL_TIME);

    return () => clearInterval(interval);
  }, [catIndex]);

  const currentCategory = CATEGORIES[catIndex];
  const items = MENU_DATA[currentCategory.id as keyof typeof MENU_DATA];

  return (
    <div className="h-screen w-screen bg-lingote-black flex flex-col overflow-hidden select-none font-sans">
      
      {/* HEADER: Adaptable Mac vs TV */}
      <header className="h-[10%] lg:h-[12%] flex items-center justify-between px-8 lg:px-16 border-b border-white/5 bg-lingote-dark/40 backdrop-blur-xl z-20">
        <div className="flex items-center gap-4 lg:gap-8">
          <img src="/logo_ropa_negro.svg" alt="Logo" className="h-12 lg:h-20 w-auto object-contain" />
          <div className="flex flex-col">
            <h1 className="text-2xl lg:text-4xl font-black tracking-tighter text-lingote-gold uppercase leading-none">
              El Lingote Español
            </h1>
            <p className="text-lingote-gold-light/50 text-[8px] lg:text-[10px] font-bold tracking-[0.4em] uppercase mt-1">
              Digital Menu Board
            </p>
          </div>
        </div>

        <div className="text-right">
          <p className="text-3xl lg:text-5xl font-mono font-light text-white tracking-tighter">
            {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </p>
          <p className="text-lingote-gold font-bold text-[10px] lg:text-xs uppercase tracking-widest opacity-60">Cartago • Costa Rica</p>
        </div>
      </header>

      {/* CONTENIDO PRINCIPAL */}
      <main className={`flex-1 flex transition-all duration-700 ease-in-out ${isTransitioning ? 'opacity-0 scale-[0.98]' : 'opacity-100 scale-100'}`}>
        
        {/* LISTADO DE PRODUCTOS (LADO IZQUIERDO) */}
        <section className={`${currentCategory.id === 'promociones' ? 'w-full px-16' : 'w-[55%] p-4 lg:p-10'} flex flex-col justify-center bg-gradient-to-r from-lingote-black to-transparent`}>
          <div className={`${currentCategory.id === 'promociones' ? 'mb-4 text-center' : 'mb-4 lg:mb-8'}`}>
            <div className={`flex items-center gap-4 mb-1 ${currentCategory.id === 'promociones' ? 'justify-center' : ''}`}>
              <span className="h-0.5 lg:h-1 w-8 lg:w-12 bg-lingote-gold"></span>
              <h2 className="text-3xl lg:text-5xl xl:text-6xl font-black text-white tracking-tighter uppercase italic">
                {currentCategory.name}
              </h2>
              <span className="h-0.5 lg:h-1 w-8 lg:w-12 bg-lingote-gold"></span>
            </div>
            <p className={`text-lingote-gold-light/60 text-xs lg:text-lg font-medium uppercase tracking-widest ${currentCategory.id === 'promociones' ? '' : 'pl-10 lg:pl-16'}`}>
              {currentCategory.description}
            </p>
          </div>

          <div className={`
            ${currentCategory.id === 'promociones' 
              ? 'grid grid-cols-2 gap-x-12 gap-y-4 lg:gap-y-6' 
              : `space-y-3 ${items.length >= 5 ? 'lg:space-y-4' : 'lg:space-y-8'} pl-10 lg:pl-16`}
          `}>
            {items.map((item: any) => (
              <div key={item.id} className="flex justify-between items-end border-b border-white/5 pb-2 lg:pb-3">
                <div className="flex-1 pr-6 lg:pr-8">
                  <div className="flex items-center gap-2 lg:gap-3 mb-0.5">
                    <h3 className="text-lg lg:text-xl xl:text-2xl font-bold text-white leading-tight uppercase tracking-tight">{item.nombre}</h3>
                    {item.badge && (
                      <span className="bg-gold-gradient text-lingote-black text-[6px] lg:text-[9px] font-black px-1.5 lg:px-2 py-0.5 rounded-md uppercase tracking-tighter shrink-0 shadow-lg">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-white/80 text-[10px] lg:text-lg italic font-medium line-clamp-1">{item.desc}</p>
                  </div>

                  <div className="text-right flex flex-col items-end">
                  {/* Si es promoción, mostrar ahorro y precio anterior */}
                  {item.precioAnterior && (
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-white/30 text-xs lg:text-lg line-through font-bold">
                        ₡{item.precioAnterior.toLocaleString()}
                      </span>
                      <span className="bg-red-600/20 text-red-500 text-[8px] lg:text-xs font-bold px-1.5 py-0.5 rounded border border-red-500/30 uppercase">
                        Ahorra ₡{item.ahorro.toLocaleString()}
                      </span>
                    </div>
                  )}
                  <span className="text-2xl lg:text-4xl xl:text-5xl font-black text-lingote-gold-light tracking-tighter leading-none">
                    <span className="text-lg lg:text-2xl mr-1 opacity-40 font-bold italic">₡</span>
                    {item.precio.toLocaleString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* GALERÍA DE PRODUCTOS FLOTANTES (SOLO SI NO ES PROMOCIONES O PARA PANTALLAS MUY GRANDES) */}
        {currentCategory.id !== 'promociones' && (
          <section className="w-[45%] relative overflow-hidden flex items-center justify-center p-12">
            <div className="absolute inset-0 bg-lingote-dark/20 mix-blend-overlay"></div>
            <div className="grid grid-cols-2 gap-6 lg:gap-10 relative z-10 w-full max-w-2xl">
              {currentCategory.images.slice(0, 4).map((img, idx) => (
                <div 
                  key={img} 
                  className="relative group animate-float shadow-2xl rounded-[2.5rem] lg:rounded-[3rem] overflow-hidden aspect-square border-2 border-white/10"
                  style={{ animationDelay: `${idx * 1.5}s` }}
                >
                  <img 
                    src={img} 
                    alt="Product" 
                    className="w-full h-full object-cover transform transition-transform duration-[10s] group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-lingote-black/60 to-transparent"></div>
                </div>
              ))}
            </div>
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-lingote-black to-transparent"></div>
          </section>
        )}
      </main>

      {/* BARRA DE PROGRESO INFERIOR */}
      <footer className="h-2 lg:h-3 bg-lingote-dark w-full relative">
        <div 
          key={catIndex} 
          className="h-full bg-gold-gradient shadow-[0_0_20px_rgba(212,175,55,0.4)] animate-progress"
          style={{ animationDuration: `${INTERVAL_TIME}ms` }}
        ></div>
      </footer>
    </div>
  );
};

export default MenuBoard;
