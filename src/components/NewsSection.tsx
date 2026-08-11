import React, { useState } from 'react';
import { Newspaper, Calendar, Clock, ArrowRight, Filter } from 'lucide-react';
import { useClubData } from '../context/ClubDataContext';
import { NewsArticle } from '../types';
import { NewsModal } from './NewsModal';

export const NewsSection: React.FC = () => {
  const { newsArticles } = useClubData();
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);

  const categories = ['Todas', 'Jogos', 'Elenco', 'Clube', 'Eventos'];

  const filteredArticles =
    selectedCategory === 'Todas'
      ? newsArticles
      : newsArticles.filter((a) => a.category === selectedCategory);

  const featuredArticle = filteredArticles.find((a) => a.featured) || filteredArticles[0];
  const otherArticles = filteredArticles.filter((a) => a.id !== featuredArticle?.id);

  return (
    <section id="noticias" className="py-16 lg:py-24 bg-[#081220] text-slate-100 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-widest mb-2">
              <Newspaper className="w-4 h-4" />
              <span>Informa e Atualizações</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black font-serif text-white tracking-tight">
              ÚLTIMAS NOTÍCIAS DO OLDBOYS FC
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-2xl">
              Fique por dentro de tudo o que acontece no clube: resultados dos jogos, bastidores do elenco, contratações, eventos e avisos aos sócios.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  selectedCategory === cat
                    ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                    : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Article Card */}
        {featuredArticle && (
          <div
            onClick={() => setActiveArticle(featuredArticle)}
            className="group cursor-pointer bg-slate-900 border border-slate-800 hover:border-amber-500/40 rounded-3xl overflow-hidden shadow-2xl mb-10 transition-all duration-300 grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="lg:col-span-7 relative h-64 sm:h-80 lg:h-auto overflow-hidden">
              <img
                src={featuredArticle.imageUrl}
                alt={featuredArticle.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-amber-500 text-slate-950 text-xs font-black px-3 py-1 rounded-md uppercase tracking-wider shadow-md">
                  Destaque • {featuredArticle.category}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-xs font-semibold text-amber-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> {featuredArticle.date}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {featuredArticle.readTime}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-amber-400 transition-colors font-serif leading-snug">
                  {featuredArticle.title}
                </h3>

                <p className="text-slate-300 text-sm leading-relaxed line-clamp-3">
                  {featuredArticle.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                <span>Ler Matéria Completa</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        )}

        {/* Secondary Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {otherArticles.map((article) => (
            <div
              key={article.id}
              onClick={() => setActiveArticle(article)}
              className="group cursor-pointer bg-slate-900 border border-slate-800 hover:border-amber-500/40 rounded-2xl overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={article.imageUrl}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md text-amber-400 border border-amber-500/30 text-[10px] font-bold px-2.5 py-1 rounded-md uppercase">
                  {article.category}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-400">
                    <Calendar className="w-3 h-3 text-amber-400" />
                    <span>{article.date}</span>
                  </div>

                  <h4 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-2 font-serif">
                    {article.title}
                  </h4>

                  <p className="text-slate-400 text-xs line-clamp-2 leading-relaxed">
                    {article.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-bold text-amber-400">
                  <span>Continuar lendo</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Full Modal */}
      <NewsModal article={activeArticle} onClose={() => setActiveArticle(null)} />
    </section>
  );
};
