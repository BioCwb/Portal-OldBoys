import React, { useState } from 'react';
import { Users, Shield, Award, ChevronRight, UserCheck, UserPlus, Sparkles } from 'lucide-react';
import { useClubData } from '../context/ClubDataContext';
import { Player } from '../types';
import { PlayerModal } from './PlayerModal';

interface SquadSectionProps {
  onOpenAthleteRegistration?: () => void;
}

export const SquadSection: React.FC<SquadSectionProps> = ({ onOpenAthleteRegistration }) => {
  const { squadPlayers } = useClubData();
  const [selectedPosition, setSelectedPosition] = useState<string>('Todos');
  const [activePlayer, setActivePlayer] = useState<Player | null>(null);

  const positions = ['Todos', 'Goleiro', 'Defensor', 'Meio-Campo', 'Atacante', 'Comissão Técnica', 'Lenda'];

  const filteredPlayers =
    selectedPosition === 'Todos'
      ? squadPlayers
      : squadPlayers.filter((p) => p.position === selectedPosition);

  return (
    <section id="elenco" className="py-16 lg:py-24 bg-[#081220] text-slate-100 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-widest mb-2">
              <Users className="w-4 h-4" />
              <span>Nossos Atletas & Lendas</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black font-serif text-white tracking-tight">
              ELENCO OFICIAL OLDBOYS FC
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-2xl">
              Conheça os guerreiros que vestem a camisa tricolor do Oldboys FC. Experiência, raça e amizade dentro e fora de campo.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            {onOpenAthleteRegistration && (
              <button
                onClick={onOpenAthleteRegistration}
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black px-4 py-2 rounded-xl text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-amber-500/20 transition-all hover:scale-105"
              >
                <UserPlus className="w-4 h-4" />
                <span>Quero Jogar no Clube</span>
              </button>
            )}

            {/* Position Filters */}
            <div className="flex flex-wrap items-center gap-2">
              {positions.map((pos) => (
                <button
                  key={pos}
                  onClick={() => setSelectedPosition(pos)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    selectedPosition === pos
                      ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                      : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
                  }`}
                >
                  {pos}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Players Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredPlayers.map((player) => (
            <div
              key={player.id}
              onClick={() => setActivePlayer(player)}
              className="group cursor-pointer bg-slate-900 border border-slate-800 hover:border-amber-500/50 rounded-2xl overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-1.5 flex flex-col relative"
            >
              {/* Image Container */}
              <div className="relative h-60 overflow-hidden bg-slate-950">
                <img
                  src={player.photoUrl}
                  alt={player.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-90" />

                {/* Jersey number badge */}
                {player.number > 0 && (
                  <span className="absolute top-3 left-3 bg-slate-950/90 text-amber-400 border border-amber-500/40 text-sm font-black w-9 h-9 rounded-xl flex items-center justify-center shadow-lg font-serif">
                    #{player.number}
                  </span>
                )}

                {/* Position tag */}
                <span className="absolute top-3 right-3 bg-amber-500 text-slate-950 font-extrabold text-[10px] px-2.5 py-1 rounded-md uppercase tracking-wider shadow-md">
                  {player.position}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="text-base font-black text-white group-hover:text-amber-400 transition-colors font-serif leading-tight">
                    {player.name}
                  </h3>
                  {player.nickname && (
                    <p className="text-xs text-amber-400 font-semibold italic mt-0.5">
                      "{player.nickname}"
                    </p>
                  )}
                </div>

                {/* Stat pills */}
                <div className="grid grid-cols-3 gap-1 py-2 px-2 bg-slate-950 rounded-xl border border-slate-800/80 text-center text-[11px]">
                  <div>
                    <span className="block font-black text-amber-400">{player.matches}</span>
                    <span className="text-[9px] text-slate-400 uppercase font-bold">Jogos</span>
                  </div>
                  <div>
                    <span className="block font-black text-amber-400">{player.goals}</span>
                    <span className="text-[9px] text-slate-400 uppercase font-bold">Gols</span>
                  </div>
                  <div>
                    <span className="block font-black text-amber-400">{player.age} anos</span>
                    <span className="text-[9px] text-slate-400 uppercase font-bold">Idade</span>
                  </div>
                </div>

                {/* CTA */}
                <div className="pt-2 flex items-center justify-between text-xs font-bold text-amber-400">
                  <span>Ver Atributos</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recruitment Banner CTA */}
        {onOpenAthleteRegistration && (
          <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-blue-950/40 to-slate-900 border border-amber-500/30 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl -z-0 pointer-events-none" />
            <div className="relative z-10 space-y-2 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>SELETIVA & INSCRIÇÕES ABERTAS</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black font-serif text-white">
                QUER VESTIR O MANTO DO OLDBOYS FC?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
                Faça o seu cadastro de atleta diretamente pelo site. Sua ficha será avaliada pela diretoria e comissão técnica para aprovação e inclusão no elenco oficial!
              </p>
            </div>

            <button
              onClick={onOpenAthleteRegistration}
              className="relative z-10 shrink-0 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black px-6 py-3.5 rounded-2xl text-xs sm:text-sm uppercase tracking-wider flex items-center gap-2.5 shadow-xl shadow-amber-500/20 transition-all hover:scale-105"
            >
              <UserPlus className="w-5 h-5" />
              <span>Cadastrar Minha Ficha</span>
            </button>
          </div>
        )}

      </div>

      {/* Player Modal */}
      <PlayerModal player={activePlayer} onClose={() => setActivePlayer(null)} />
    </section>
  );
};
