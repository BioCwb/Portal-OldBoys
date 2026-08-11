import React from 'react';
import { X, Shield, Award, Activity, Calendar, Zap, Star } from 'lucide-react';
import { Player } from '../types';

interface PlayerModalProps {
  player: Player | null;
  onClose: () => void;
}

export const PlayerModal: React.FC<PlayerModalProps> = ({ player, onClose }) => {
  if (!player) return null;

  const stats = [
    { label: 'Velocidade', val: player.radarStats.speed },
    { label: 'Passe / Visão', val: player.radarStats.passing },
    { label: 'Chute / Finalização', val: player.radarStats.shooting },
    { label: 'Defesa / Desarme', val: player.radarStats.defense },
    { label: 'Drible / Controle', val: player.radarStats.dribbling },
    { label: 'Fôlego / Raça', val: player.radarStats.stamina },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden p-6 sm:p-8 text-slate-100 max-h-[90vh] overflow-y-auto space-y-6">
        
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-slate-950 text-slate-400 hover:text-white rounded-full border border-slate-800 transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Profile Header */}
        <div className="flex flex-col sm:flex-row items-center gap-6 pb-6 border-b border-slate-800">
          <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 border-amber-500/50 shadow-xl shrink-0">
            <img
              src={player.photoUrl}
              alt={player.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {player.number > 0 && (
              <span className="absolute bottom-1 right-1 bg-amber-500 text-slate-950 font-black text-sm px-2 py-0.5 rounded shadow-md">
                #{player.number}
              </span>
            )}
          </div>

          <div className="space-y-2 text-center sm:text-left flex-1">
            <span className="inline-block bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-bold px-3 py-1 rounded-md uppercase tracking-wider">
              {player.position}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white font-serif">
              {player.name}
            </h2>
            {player.nickname && (
              <p className="text-sm font-semibold text-amber-400 italic">
                "{player.nickname}"
              </p>
            )}

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-slate-400 pt-1 font-semibold">
              <span>{player.age} anos</span>
              <span>•</span>
              <span>No clube desde {player.joinedYear}</span>
              <span>•</span>
              <span>Pé: {player.favoriteLeg}</span>
            </div>
          </div>
        </div>

        {/* Quick Numbers Bar */}
        <div className="grid grid-cols-3 gap-3 text-center bg-slate-950 p-4 rounded-xl border border-slate-800">
          <div>
            <span className="block text-2xl font-black text-amber-400 font-serif">{player.matches}</span>
            <span className="text-[10px] uppercase font-bold text-slate-400">Jogos</span>
          </div>
          <div>
            <span className="block text-2xl font-black text-amber-400 font-serif">{player.goals}</span>
            <span className="text-[10px] uppercase font-bold text-slate-400">Gols</span>
          </div>
          <div>
            <span className="block text-2xl font-black text-amber-400 font-serif">{player.assists}</span>
            <span className="text-[10px] uppercase font-bold text-slate-400">Assistências</span>
          </div>
        </div>

        {/* Bio */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold uppercase text-amber-400 tracking-wider flex items-center gap-1.5">
            <Star className="w-4 h-4 fill-amber-400" /> Biografia & Histórico
          </h4>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-slate-950/50 p-4 rounded-xl border border-slate-800">
            {player.bio}
          </p>
        </div>

        {/* Radar / Stat Bars */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase text-amber-400 tracking-wider flex items-center gap-1.5">
            <Zap className="w-4 h-4" /> Atributos Técnicos
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800">
            {stats.map((s) => (
              <div key={s.label} className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-300">{s.label}</span>
                  <span className="text-amber-400">{s.val} / 100</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-amber-500 to-amber-400 h-full rounded-full transition-all duration-500"
                    style={{ width: `${s.val}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Close Button */}
        <div className="pt-2 flex justify-end">
          <button
            onClick={onClose}
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-2.5 rounded-xl text-xs uppercase"
          >
            Fechar Ficha
          </button>
        </div>
      </div>
    </div>
  );
};
