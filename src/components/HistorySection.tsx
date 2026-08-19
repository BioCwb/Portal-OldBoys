import React, { useState } from 'react';
import { Trophy, Award, Crown, Star, History, Image as ImageIcon, ArrowRight, Sparkles } from 'lucide-react';
import { TROPHIES, CLUB_TIMELINE } from '../data/mockData';
import { useClubData } from '../context/ClubDataContext';
import { GalleryModal } from './GalleryModal';

export const HistorySection: React.FC = () => {
  const { galleryItems } = useClubData();
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [selectedPhotoId, setSelectedPhotoId] = useState<string | null>(null);

  const handleOpenPhoto = (id: string) => {
    setSelectedPhotoId(id);
    setIsGalleryOpen(true);
  };

  const handleOpenFullGallery = () => {
    setSelectedPhotoId(null);
    setIsGalleryOpen(true);
  };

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

        {/* Historic Photo Gallery / Mural de Memórias */}
        <div className="space-y-6 pt-8 border-t border-slate-800">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/30">
                  <ImageIcon className="w-4 h-4" />
                </span>
                <h3 className="text-2xl font-black text-white font-serif tracking-tight">
                  Mural de Memórias & Galeria de Fotos
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Registros fotográficos de jogos, resenhas, conquistas e momentos históricos do clube
              </p>
            </div>

            <button
              onClick={handleOpenFullGallery}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs sm:text-sm shadow-lg shadow-amber-500/20 transition-all group shrink-0"
            >
              <span>Ver Galeria Completa ({galleryItems.length})</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {galleryItems.slice(0, 8).map((item) => (
              <div
                key={item.id}
                onClick={() => handleOpenPhoto(item.id)}
                className="group cursor-pointer relative h-56 rounded-2xl overflow-hidden border border-slate-800 hover:border-amber-500/60 shadow-lg transition-all duration-300 bg-slate-900 flex flex-col justify-end"
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />

                {/* Top Category Badge */}
                <div className="absolute top-3 left-3 z-10">
                  <span className="px-2.5 py-0.5 rounded-md bg-slate-950/80 backdrop-blur-md text-amber-400 border border-slate-700/80 text-[10px] font-extrabold uppercase tracking-wider">
                    {item.category}
                  </span>
                </div>

                {item.featured && (
                  <div className="absolute top-3 right-3 z-10">
                    <span className="px-2 py-0.5 rounded-md bg-amber-500 text-slate-950 text-[10px] font-black uppercase flex items-center gap-1 shadow-md">
                      <Sparkles className="w-3 h-3" />
                      Destaque
                    </span>
                  </div>
                )}

                {/* Gradient and Title info */}
                <div className="relative z-10 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent p-4 pt-10 space-y-1 transform transition-transform">
                  <p className="text-xs font-black text-white group-hover:text-amber-400 transition-colors line-clamp-2">
                    {item.title}
                  </p>
                  {item.date && (
                    <p className="text-[11px] text-slate-400 font-medium">
                      {item.date}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {galleryItems.length > 8 && (
            <div className="text-center pt-2">
              <button
                onClick={handleOpenFullGallery}
                className="inline-flex items-center gap-2 text-xs font-bold text-amber-400 hover:text-amber-300 transition-colors"
              >
                <span>+ Ver todas as {galleryItems.length} fotos na galeria completa</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

      </div>

      {/* Interactive Photo Gallery Modal */}
      <GalleryModal
        isOpen={isGalleryOpen}
        onClose={() => setIsGalleryOpen(false)}
        items={galleryItems}
        initialItemId={selectedPhotoId}
      />
    </section>
  );
};

