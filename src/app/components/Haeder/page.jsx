import React from "react";

export default function Home() {
  return (
    <div className="px-5">
      {/* Wrapper بزاوية دائرية + قصّ المحتوى داخلو */}
      <div
        className="relative w-full h-screen rounded-[40px] overflow-hidden"
        style={{ backgroundImage: "url('/maxttvbg.jpg')" }}
      >
        {/* الخلفية */}
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/maxttvbg.jpg')" }} />

        {/* Gradient overlays: يسار غامق + أسفل خفيف باش النص يبان */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/30 to-transparent" />

        
        {/* Hero content */}
        <section className="relative z-10 h-full flex items-center">
          <div className="px-6 md:px-10 pb-10 md:pb-16 max-w-5xl">
            <h1 className="text-white text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
              TU SUSCRIPCIÓN IPTV <br className="hidden md:block" />
              ESPAÑA SIN LÍMITES, <br className="hidden md:block" />
              AL MEJOR PRECIO
            </h1>

            <p className="mt-5 text-white/85 text-base md:text-lg leading-relaxed max-w-2xl">
              Disfruta de +34.000 canales en vivo, películas, y series desde cualquier parte de España. IPTV España
              confiable, sin cortes, sin contratos, con soporte 24/7. Compatible con todos tus dispositivos.
              ¡Empieza hoy con una suscripción sencilla y rápida!
            </p>

            <button className="mt-6 flex items-center gap-3 bg-white text-black px-6 py-3 rounded-full w-fit hover:bg-gray-200 transition font-semibold">
              Activa tu Suscripción IPTV España
              <span className="flex items-center justify-center w-8 h-8 bg-black text-white rounded-full">→</span>
            </button>

            {/* Stats + avatars */}
            <div className="mt-10 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-x-12 gap-y-6">
                <div>
                  <h3 className="text-white text-4xl md:text-5xl leading-none">34.000+</h3>
                  <p className="text-white/80 text-sm mt-1">canales en vivo</p>
                </div>
                <div>
                  <h3 className="text-white text-4xl md:text-5xl leading-none">12.000+</h3>
                  <p className="text-white/80 text-sm mt-1">películas (VOD)</p>
                </div>
                <div>
                  <h3 className="text-white text-4xl md:text-5xl leading-none">20.000+</h3>
                  <p className="text-white/80 text-sm mt-1">Serie Videos</p>
                </div>
              </div>

              {/* Avatars + rating */}
              <div className="flex items-end  ml-auto gap-4">
                <div className="flex -space-x-4">
                  <img src="/ava1.jpg" className="w-12 h-12 rounded-full ring-2 ring-white object-cover" alt="" />
                  <img src="/ava1.jpg" className="w-12 h-12 rounded-full ring-2 ring-white object-cover" alt="" />
                  <img src="/ava1.jpg" className="w-12 h-12 rounded-full ring-2 ring-white object-cover" alt="" />
                  <img src="/ava1.jpg" className="w-12 h-12 rounded-full ring-2 ring-white object-cover" alt="" />
                </div>
                <div className="text-white">
                  <p className="text-sm font-medium">
                    70k+ <span className="text-white/90">Clientes felices</span>
                  </p>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} viewBox="0 0 20 20" className="w-4 h-4 fill-yellow-400">
                        <path d="M10 15.27 16.18 19l-1.64-7.03L20 7.24l-7.19-.61L10 0 7.19 6.63 0 7.24l5.46 4.73L3.82 19z" />
                      </svg>
                    ))}
                    <span className="ml-2 text-white/90 text-sm">/5</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
