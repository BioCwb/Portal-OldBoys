import React, { useState } from 'react';
import { ShoppingBag, Star, Search, Check, Plus, Tag } from 'lucide-react';
import { useClubData } from '../context/ClubDataContext';
import { Product } from '../types';

interface StoreSectionProps {
  onAddToCart: (product: Product, selectedSize: string) => void;
}

export const StoreSection: React.FC<StoreSectionProps> = ({ onAddToCart }) => {
  const { storeProducts } = useClubData();
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [addedAnimation, setAddedAnimation] = useState<string | null>(null);

  const categories = ['Todas', 'Camisas', 'Agasalhos', 'Acessórios', 'Retrô'];

  const filteredProducts = storeProducts.filter((product) => {
    const matchesCategory = selectedCategory === 'Todas' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleSizeSelect = (productId: string, size: string) => {
    setSelectedSizes((prev) => ({ ...prev, [productId]: size }));
  };

  const handleAdd = (product: Product) => {
    const size = selectedSizes[product.id] || product.sizes[0];
    onAddToCart(product, size);
    setAddedAnimation(product.id);
    setTimeout(() => setAddedAnimation(null), 1500);
  };

  return (
    <section id="loja" className="py-16 lg:py-24 bg-[#081220] text-slate-100 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-widest mb-2">
              <ShoppingBag className="w-4 h-4" />
              <span>Produtos Oficiais Licenciados</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black font-serif text-white tracking-tight">
              LOJA OFICIAL OLDBOYS FC
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-2xl">
              Vista as cores do Oldboys FC com orgulho! Manta, camisas oficiais de jogo, jaquetas e acessórios de alta durabilidade.
            </p>
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-72">
            <input
              type="text"
              placeholder="Buscar produto..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => {
            const currentSize = selectedSizes[product.id] || product.sizes[0];
            const isAdded = addedAnimation === product.id;

            return (
              <div
                key={product.id}
                className="bg-slate-900 border border-slate-800 hover:border-amber-500/40 rounded-3xl overflow-hidden shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group"
              >
                <div>
                  {/* Image Container */}
                  <div className="relative h-64 overflow-hidden bg-slate-950">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />

                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                      {product.isNew && (
                        <span className="bg-amber-500 text-slate-950 text-[10px] font-black px-2.5 py-1 rounded-md uppercase tracking-wider shadow-md">
                          Lançamento
                        </span>
                      )}
                      <span className="bg-slate-950/80 backdrop-blur-md text-amber-400 border border-amber-500/30 text-[10px] font-bold px-2.5 py-1 rounded-md uppercase">
                        {product.category}
                      </span>
                    </div>

                    <div className="absolute top-3 right-3 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-slate-800 text-[11px] font-bold text-amber-400 flex items-center gap-1">
                      <Star className="w-3 h-3 fill-amber-400" />
                      <span>{product.rating}</span>
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="text-lg font-black text-white font-serif group-hover:text-amber-400 transition-colors leading-snug">
                        {product.name}
                      </h3>
                      <p className="text-slate-400 text-xs mt-1 leading-relaxed line-clamp-2">
                        {product.description}
                      </p>
                    </div>

                    {/* Size selector */}
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-bold uppercase text-slate-400">
                        Tamanho: <span className="text-amber-400 font-extrabold">{currentSize}</span>
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {product.sizes.map((sz) => (
                          <button
                            key={sz}
                            onClick={() => handleSizeSelect(product.id, sz)}
                            className={`px-3 py-1 rounded-lg text-xs font-bold border transition-all ${
                              currentSize === sz
                                ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-sm'
                                : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
                            }`}
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Pricing & Add to Cart Footer */}
                <div className="p-6 pt-0 border-t border-slate-800/80 mt-4 flex items-center justify-between gap-4">
                  <div>
                    {product.oldPrice && (
                      <span className="block text-xs text-slate-500 line-through">
                        R$ {product.oldPrice.toFixed(2)}
                      </span>
                    )}
                    <span className="text-2xl font-black text-amber-400 font-serif">
                      R$ {product.price.toFixed(2)}
                    </span>
                  </div>

                  <button
                    onClick={() => handleAdd(product)}
                    id={`btn-add-to-cart-${product.id}`}
                    className={`px-5 py-3 rounded-xl font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-md ${
                      isAdded
                        ? 'bg-emerald-500 text-slate-950 shadow-emerald-500/20'
                        : 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/20'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Adicionado!</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        <span>Comprar</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
