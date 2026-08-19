import React, { useState, useEffect } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Calendar,
  Tag,
  Sparkles,
  Filter,
  Image as ImageIcon,
  ZoomIn,
} from 'lucide-react';
import { GalleryItem } from '../types';

interface GalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: GalleryItem[];
  initialItemId?: string | null;
}

export const GalleryModal: React.FC<GalleryModalProps> = ({
  isOpen,
  onClose,
  items,
  initialItemId,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  // Set initial item if requested
  useEffect(() => {
    if (initialItemId && items.length > 0) {
      const found = items.find((i) => i.id === initialItemId);
      if (found) {
        setActiveItem(found);
      }
    }
  }, [initialItemId, items]);

  // Handle escape key and arrow navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'Escape') {
        if (activeItem) {
          setActiveItem(null);
        } else {
          onClose();
        }
      } else if (activeItem) {
        if (e.key === 'ArrowRight') {
          handleNext();
        } else if (e.key === 'ArrowLeft') {
          handlePrev();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeItem, items]);

  if (!isOpen) return null;

  const categories = [
    { id: 'all', label: 'Todas as Fotos' },
    { id: 'Conquistas', label: '🏆 Conquistas' },
    { id: 'Jogos', label: '⚽ Jogos' },
    { id: 'Resenha', label: '🍻 Resenha' },
    { id: 'Histórico', label: '📜 Histórico' },
    { id: 'Torcida', label: '📣 Torcida' },
    { id: 'Bastidores', label: '👟 Bastidores' },
  ];

  const filteredItems = items.filter((item) => {
    if (selectedCategory === 'all') return true;
    return item.category === selectedCategory;
  });

  const currentIndex = activeItem ? filteredItems.findIndex((i) => i.id === activeItem.id) : -1;

  const handlePrev = () => {
    if (filteredItems.length === 0) return;
    if (currentIndex <= 0) {
      setActiveItem(filteredItems[filteredItems.length - 1]);
    } else {
      setActiveItem(filteredItems[currentIndex - 1]);
    }
  };

  const handleNext = () => {
    if (filteredItems.length === 0) return;
    if (currentIndex >= filteredItems.length - 1) {
      setActiveItem(filteredItems[0]);
    } else {
      setActiveItem(filteredItems[currentIndex + 1]);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 lg:p-6 bg-slate-950/95 backdrop-blur-xl overflow-y-auto">
      <div className="relative w-full max-w-7xl max-h-[96vh] bg-[#0B192C] border border-slate-800 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-fadeIn">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-slate-800 flex items-center justify-between bg-slate-900/60 sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black font-serif text-white tracking-tight flex items-center gap-2">
                Galeria Oficial de Fotos & Memórias
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 font-sans font-bold">
                  {items.length} fotos
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-400">
                Momentos marcantes, conquistas, resenhas e a história viva do Oldboys FC
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors"
            title="Fechar Galeria"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Categories */}
        <div className="px-4 sm:px-6 py-3 border-b border-slate-800 bg-slate-950/40 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <Filter className="w-4 h-4 text-slate-500 shrink-0 ml-1 mr-1" />
          {categories.map((cat) => {
            const count =
              cat.id === 'all'
                ? items.length
                : items.filter((i) => i.category === cat.id).length;

            if (count === 0 && cat.id !== 'all') return null;

            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                  selectedCategory === cat.id
                    ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20 font-black'
                    : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    selectedCategory === cat.id
                      ? 'bg-slate-950/20 text-slate-950'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Photos Grid Content */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 custom-scrollbar">
          {filteredItems.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <ImageIcon className="w-12 h-12 text-slate-600 mx-auto" />
              <p className="text-base text-slate-300 font-bold">Nenhuma foto encontrada nesta categoria.</p>
              <p className="text-xs text-slate-500">Selecione outra categoria ou adicione novas fotos no painel de administração.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setActiveItem(item)}
                  className="group relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 hover:border-amber-500/50 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-amber-500/10 flex flex-col"
                >
                  {/* Photo Container */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="p-2.5 rounded-full bg-amber-500/90 text-slate-950 font-bold shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform flex items-center gap-1.5 text-xs">
                        <ZoomIn className="w-4 h-4" />
                        Ampliar Foto
                      </span>
                    </div>

                    {/* Category Tag Badge */}
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-md bg-slate-950/80 backdrop-blur-md text-amber-400 border border-slate-700/80 text-[10px] font-extrabold uppercase tracking-wider">
                      {item.category}
                    </span>

                    {item.featured && (
                      <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md bg-amber-500 text-slate-950 text-[10px] font-black uppercase flex items-center gap-1 shadow-md">
                        <Sparkles className="w-3 h-3" />
                        Destaque
                      </span>
                    )}
                  </div>

                  {/* Info Card */}
                  <div className="p-4 space-y-1.5 flex-1 flex flex-col justify-between">
                    <h3 className="text-sm font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-2">
                      {item.title}
                    </h3>
                    
                    {item.description && (
                      <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    )}

                    {item.date && (
                      <div className="pt-2 flex items-center gap-1.5 text-[11px] text-slate-500 font-medium border-t border-slate-800/60 mt-auto">
                        <Calendar className="w-3 h-3 text-amber-500/70" />
                        <span>{item.date}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Fullscreen Lightbox View */}
        {activeItem && (
          <div className="fixed inset-0 z-60 bg-slate-950/98 backdrop-blur-2xl flex flex-col items-center justify-between p-3 sm:p-6 animate-fadeIn">
            {/* Top Bar */}
            <div className="w-full max-w-6xl flex items-center justify-between py-2 z-10">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-400 text-xs font-black uppercase">
                  {activeItem.category}
                </span>
                {currentIndex >= 0 && (
                  <span className="text-xs text-slate-400 font-medium">
                    {currentIndex + 1} de {filteredItems.length}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.open(activeItem.imageUrl, '_blank')}
                  className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-xs font-semibold flex items-center gap-1.5"
                  title="Abrir imagem original em nova aba"
                >
                  <Maximize2 className="w-4 h-4" />
                  <span className="hidden sm:inline">Imagem Original</span>
                </button>
                <button
                  onClick={() => setActiveItem(null)}
                  className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800"
                  title="Voltar para a grade de fotos"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Central Media Stage */}
            <div className="relative w-full max-w-5xl flex-1 flex items-center justify-center my-auto min-h-0">
              {/* Previous Button */}
              <button
                onClick={handlePrev}
                className="absolute left-0 sm:-left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-900/90 text-white hover:bg-amber-500 hover:text-slate-950 border border-slate-700 shadow-2xl transition-all z-20"
                title="Foto anterior (Seta esquerda)"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Main Photo Image */}
              <div className="relative max-h-[70vh] flex items-center justify-center rounded-2xl overflow-hidden shadow-2xl border border-slate-800">
                <img
                  src={activeItem.imageUrl}
                  alt={activeItem.title}
                  className="max-h-[70vh] w-auto max-w-full object-contain rounded-2xl"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Next Button */}
              <button
                onClick={handleNext}
                className="absolute right-0 sm:-right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-900/90 text-white hover:bg-amber-500 hover:text-slate-950 border border-slate-700 shadow-2xl transition-all z-20"
                title="Próxima foto (Seta direita)"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Bottom Caption Info */}
            <div className="w-full max-w-3xl bg-slate-900/80 border border-slate-800 rounded-2xl p-4 sm:p-5 text-center space-y-1.5 backdrop-blur-md mt-3">
              <h3 className="text-base sm:text-lg font-black text-white font-serif">
                {activeItem.title}
              </h3>
              {activeItem.description && (
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl mx-auto">
                  {activeItem.description}
                </p>
              )}
              {activeItem.date && (
                <p className="text-xs text-amber-400 font-semibold pt-1">
                  📅 {activeItem.date}
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
