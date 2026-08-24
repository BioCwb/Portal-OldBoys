import React, { useState, useEffect } from 'react';
import { Shield, Trophy, Users, Calendar, ArrowRight, Play, Star, MapPin } from 'lucide-react';
import { CLUB_IMAGES } from '../data/mockData';
import { useClubData } from '../context/ClubDataContext';
import { parseMatchDateTime, calculateTimeRemaining } from '../utils/dateUtils';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
  onOpenMatchDetails: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate, onOpenMatchDetails }) => {
  const { heroConfig, matchHistory } = useClubData();

  // Find latest finished match & next upcoming match from state/database
  const lastFinishedMatch = matchHistory.find((m) => m.status === 'FINISHED') || matchHistory[0];
  const upcomingMatch = matchHistory.find((m) => m.status === 'UPCOMING');

  // Dynamically calculate countdown based on upcoming match registered date & time
  const [timeLeft, setTimeLeft] = useState(() => {
    if (!upcomingMatch) return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
    const target = parseMatchDateTime(upcomingMatch.date, upcomingMatch.time);
    return calculateTimeRemaining(target);
  });

  useEffect(() => {
    if (!upcomingMatch) return;
    const updateCountdown = () => {
      const target = parseMatchDateTime(upcomingMatch.date, upcomingMatch.time);
      setTimeLeft(calculateTimeRemaining(target));
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, [upcomingMatch?.date, upcomingMatch?.time]);

  return (
    <section id="inicio" className="relative bg-[#0B192C] text-white overflow-hidden pt-6 pb-16 lg:pb-24">
      {/* Background Decorative Gradients & Stadium Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-[#0B192C] to-[#070F1B] opacity-90" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-amber-500/10 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#0B192C] to-transparent z-10" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Tag / Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs sm:text-sm font-semibold tracking-wide">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>{heroConfig.badgeText || 'O Maior Clube de Futebol Veterano do Estado'}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-serif tracking-tight text-white leading-none">
              {heroConfig.titleLine1 || 'OLDBOYS FC:'} <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 uppercase">
                {heroConfig.titleLine2 || 'A PAIXÃO NÃO ENVELHECE!'}
              </span>
            </h1>

            {/* Paragraph */}
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed font-normal mx-auto lg:mx-0">
              {heroConfig.description || 'A tradição, o respeito e a pura raça do futebol de veteranos. Desde 17/12/2017 unindo amizade, conquistas inesquecíveis e futebol de altíssimo nível.'}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                onClick={() => onNavigate('jogos')}
                id="btn-hero-proximo-jogo"
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black px-6 py-3.5 rounded-xl shadow-lg shadow-amber-500/20 transition-all transform hover:-translate-y-0.5 flex items-center gap-2 text-sm sm:text-base uppercase tracking-wider"
              >
                <Calendar className="w-5 h-5 text-slate-950" />
                <span>Ver Próximo Jogo</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('elenco')}
                id="btn-hero-elenco"
                className="bg-slate-800/90 hover:bg-slate-800 text-slate-200 hover:text-white font-bold px-6 py-3.5 rounded-xl border border-slate-700 hover:border-amber-500/50 transition-all flex items-center gap-2 text-sm sm:text-base"
              >
                <Users className="w-5 h-5 text-amber-400" />
                <span>Conhecer Elenco</span>
              </button>

              <button
                onClick={() => onNavigate('loja')}
                id="btn-hero-loja"
                className="bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 font-bold px-5 py-3.5 rounded-xl border border-amber-500/30 transition-all text-sm sm:text-base flex items-center gap-2"
              >
                <span>Loja Oficial</span>
              </button>
            </div>

            {/* Quick Match Countdown Bar */}
            {upcomingMatch && (
              <div className="pt-4">
                <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xl backdrop-blur-md">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                        <Calendar className="w-5 h-5" />
                      </div>
                      <div className="text-left">
                        <p className="text-xs uppercase font-bold text-amber-400 tracking-wider">
                          {upcomingMatch?.competition || 'Próxima Partida'}
                        </p>
                        <p className="text-sm font-bold text-white flex items-center gap-1.5">
                          <span>{upcomingMatch?.homeTeam?.name || 'Oldboys FC'}</span>
                          <span className="text-amber-400 font-extrabold">VS</span>
                          <span>{upcomingMatch?.awayTeam?.name || 'Adversário'}</span>
                        </p>
                      </div>
                    </div>

                    {/* Timer Boxes */}
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="bg-slate-950 px-2.5 py-1.5 rounded-lg border border-slate-800 text-center min-w-[48px]">
                        <span className="block text-base sm:text-lg font-black text-amber-400 leading-none">
                          {String(timeLeft.days).padStart(2, '0')}
                        </span>
                        <span className="text-[9px] uppercase font-bold text-slate-400">Dias</span>
                      </div>
                      <span className="text-amber-500 font-bold text-lg">:</span>
                      <div className="bg-slate-950 px-2.5 py-1.5 rounded-lg border border-slate-800 text-center min-w-[48px]">
                        <span className="block text-base sm:text-lg font-black text-amber-400 leading-none">
                          {String(timeLeft.hours).padStart(2, '0')}
                        </span>
                        <span className="text-[9px] uppercase font-bold text-slate-400">Horas</span>
                      </div>
                      <span className="text-amber-500 font-bold text-lg">:</span>
                      <div className="bg-slate-950 px-2.5 py-1.5 rounded-lg border border-slate-800 text-center min-w-[48px]">
                        <span className="block text-base sm:text-lg font-black text-amber-400 leading-none">
                          {String(timeLeft.minutes).padStart(2, '0')}
                        </span>
                        <span className="text-[9px] uppercase font-bold text-slate-400">Min</span>
                      </div>
                      <span className="text-amber-500 font-bold text-lg">:</span>
                      <div className="bg-slate-950 px-2.5 py-1.5 rounded-lg border border-slate-800 text-center min-w-[48px]">
                        <span className="block text-base sm:text-lg font-black text-amber-400 leading-none">
                          {String(timeLeft.seconds).padStart(2, '0')}
                        </span>
                        <span className="text-[9px] uppercase font-bold text-slate-400">Seg</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Hero Visual Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-amber-700 rounded-3xl blur-xl opacity-30 animate-pulse" />
              
              <div className="relative bg-slate-900 border-2 border-amber-500/30 rounded-3xl overflow-hidden shadow-2xl group">
                <img
                  src={heroConfig.heroImageUrl || CLUB_IMAGES.hero}
                  alt="Oldboys FC Destaque Principal"
                  className="w-full h-[380px] sm:h-[440px] object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C] via-transparent to-transparent opacity-90" />

                {/* Floating Crest Badge */}
                <div className="absolute top-4 right-4 bg-slate-950/80 backdrop-blur-md p-2.5 rounded-2xl border border-amber-500/40 shadow-xl flex items-center gap-2">
                  <img
                    src={heroConfig.crestUrl || CLUB_IMAGES.crest}
                    alt="Escudo Oldboys FC"
                    className="w-10 h-10 rounded-full object-cover bg-black"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <span className="block text-xs font-black text-amber-400 uppercase">Oldboys FC</span>
                    <span className="block text-[10px] text-slate-300 font-semibold">{heroConfig.foundedText || 'Fundado em 2005'}</span>
                  </div>
                </div>

                {/* Bottom Overlay Card */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-slate-950/80 backdrop-blur-md border border-slate-800">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase font-bold text-amber-400 tracking-wider">
                        {heroConfig.featuredMatchLabel || 'ÚLTIMO RESULTADO'}
                      </p>
                      <h4 className="text-lg font-black text-white">
                        {heroConfig.featuredMatchScore ||
                          (lastFinishedMatch
                            ? `${lastFinishedMatch.homeTeam.name} ${lastFinishedMatch.homeTeam.score ?? 0} x ${lastFinishedMatch.awayTeam.score ?? 0} ${lastFinishedMatch.awayTeam.name}`
                            : 'Oldboys FC 3 x 2 Fanaticos')}
                      </h4>
                      <p className="text-xs text-slate-300 mt-0.5">
                        {heroConfig.featuredMatchHighlight ||
                          (lastFinishedMatch?.scorers && lastFinishedMatch.scorers.length > 0
                            ? `Gols: ${lastFinishedMatch.scorers.join(', ')}`
                            : lastFinishedMatch?.summary ||
                              'Com duas grandes defesas de Viana e 3 cobranças seguras de Seedorf, Daniclei e Deoclecio. sagramos Bicampeões da copa barro preto.')}
                      </p>
                    </div>
                    <button
                      onClick={onOpenMatchDetails}
                      className="bg-amber-500 hover:bg-amber-400 text-slate-950 p-2.5 rounded-xl font-bold shadow-md transition-all hover:scale-110 shrink-0 ml-2"
                      title="Ver detalhes da partida"
                    >
                      <Play className="w-4 h-4 fill-slate-950" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Club Statistics Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 border-t border-slate-800/80 pt-8">
          <div className="bg-slate-900/50 border border-slate-800/60 p-4 rounded-2xl text-center hover:border-amber-500/30 transition-colors">
            <span className="block text-3xl sm:text-4xl font-black text-amber-400 font-serif">20+</span>
            <span className="text-xs sm:text-sm font-semibold text-slate-300 uppercase tracking-wider">Anos de Tradição</span>
          </div>
          <div className="bg-slate-900/50 border border-slate-800/60 p-4 rounded-2xl text-center hover:border-amber-500/30 transition-colors">
            <span className="block text-3xl sm:text-4xl font-black text-amber-400 font-serif">15+</span>
            <span className="text-xs sm:text-sm font-semibold text-slate-300 uppercase tracking-wider">Títulos Conquistados</span>
          </div>
          <div className="bg-slate-900/50 border border-slate-800/60 p-4 rounded-2xl text-center hover:border-amber-500/30 transition-colors">
            <span className="block text-3xl sm:text-4xl font-black text-amber-400 font-serif">380+</span>
            <span className="text-xs sm:text-sm font-semibold text-slate-300 uppercase tracking-wider">Partidas Oficiais</span>
          </div>
          <div className="bg-slate-900/50 border border-slate-800/60 p-4 rounded-2xl text-center hover:border-amber-500/30 transition-colors">
            <span className="block text-3xl sm:text-4xl font-black text-amber-400 font-serif">1.200+</span>
            <span className="text-xs sm:text-sm font-semibold text-slate-300 uppercase tracking-wider">Sócios Apaixonados</span>
          </div>
        </div>

      </div>
    </section>
  );
};
