import React, { useState } from 'react';
import { Trophy, Award, Crown, Star, History, Image as ImageIcon, X } from 'lucide-react';
import { TROPHIES, CLUB_TIMELINE, CLUB_IMAGES } from '../data/mockData';

export const HistorySection: React.FC = () => {
  const [activePhoto, setActivePhoto] = useState<string | null>(null);

  const galleryImages = [
    { url: CLUB_IMAGES.hero, title: 'Comemoração do Título de 2025' },
    { url: 'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=800&q=80', title: 'Equipe de 2010 reunida na Sede Social' },
    { url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80', title: 'Entrada Triunfal no Estádio Municipal' },
    { url: 'https://images.unsplash.com/photo-1511886929837-354d827aae26?auto=format&fit=crop&w=800&q=80', title: 'Churrasco dos Campeões e Resenha de Domingo' },
  ];

  return (
    <section id="historia" className="py-16 lg:py-24 bg-[#0B192C] text-slate-100 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <History className="w-3.5 h-3.5" />
            <span>Fundado em 17/12/2017</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black font-serif text-white tracking-tight">
            NOSSA HISTÓRIA & SALA DE TROFÉUS
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            O Oldboys FC nasceu do amor ao futebol e do desejo de manter viva a chama da rivalidade saudável e da amizade leal. Relembre nossa trajetória e nossas maiores conquistas.
          </p>
        </div>

        {/* Timeline & Trophy Cabinet Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          
          {/* Left Column: Timeline */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-xl font-black text-white font-serif flex items-center gap-2 pb-3 border-b border-slate-800">
              <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
              Linha do Tempo
            </h3>

            <div className="relative border-l-2 border-amber-500/30 ml-4 space-y-8">
              {CLUB_TIMELINE.map((item, index) => (
                <div key={index} className="relative pl-6">
                  {/* Dot */}
                  <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-amber-500 border-2 border-slate-900 shadow-[0_0_10px_rgba(251,191,36,0.6)]" />

                  <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-lg space-y-2 hover:border-amber-500/40 transition-colors">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-black text-amber-400 font-serif bg-amber-500/10 px-2.5 py-0.5 rounded">
                        {item.year}
                      </span>
                    </div>
                    <h4 className="text-base font-bold text-white font-serif">{item.title}</h4>
                    <p className="text-slate-300 text-xs leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Trophy Room */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-xl font-black text-white font-serif flex items-center gap-2 pb-3 border-b border-slate-800">
              <Trophy className="w-5 h-5 text-amber-400" />
              Galeria de Conquistas & Taças
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {TROPHIES.map((trophy) => (
                <div
                  key={trophy.id}
                  className="bg-slate-900 border border-slate-800 hover:border-amber-500/50 p-5 rounded-2xl shadow-lg transition-all space-y-3 group"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                      <Trophy className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-black text-amber-400 bg-slate-950 px-2.5 py-1 rounded-md border border-slate-800">
                      {trophy.year}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase font-extrabold text-amber-300/80 tracking-wider">
                      {trophy.category}
                    </span>
                    <h4 className="text-sm font-bold text-white font-serif group-hover:text-amber-400 transition-colors">
                      {trophy.title}
                    </h4>
                  </div>

                  <p className="text-slate-400 text-xs leading-relaxed">
                    {trophy.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Historic Photo Gallery */}
        <div className="space-y-6 pt-6 border-t border-slate-800">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-black text-white font-serif flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-amber-400" />
              Mural de Memórias
            </h3>
            <span className="text-xs text-slate-400 font-semibold">Clique na foto para ampliar</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.map((img, i) => (
              <div
                key={i}
                onClick={() => setActivePhoto(img.url)}
                className="group cursor-pointer relative h-48 rounded-2xl overflow-hidden border border-slate-800 hover:border-amber-500/50 shadow-md"
              >
                <img
                  src={img.url}
                  alt={img.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                  <p className="text-xs font-bold text-white leading-tight">{img.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-fadeIn">
          <div className="relative max-w-4xl w-full max-h-[90vh] overflow-hidden rounded-2xl border border-slate-700">
            <button
              onClick={() => setActivePhoto(null)}
              className="absolute top-4 right-4 bg-slate-950/80 text-white p-2.5 rounded-full z-10 border border-slate-700 hover:bg-slate-900"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={activePhoto}
              alt="Ampliada"
              className="w-full h-auto max-h-[85vh] object-contain mx-auto"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      )}
    </section>
  );
};
