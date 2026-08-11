import React from 'react';
import { X, Calendar, MapPin, Trophy, Shield, Users, Award, Play } from 'lucide-react';
import { Match } from '../types';

interface MatchDetailModalProps {
  match: Match | null;
  onClose: () => void;
}

export const MatchDetailModal: React.FC<MatchDetailModalProps> = ({ match, onClose }) => {
  if (!match) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden p-6 text-slate-100 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
              {match.competition}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 bg-slate-800 text-slate-400 hover:text-white rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Score Board */}
        <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 via-transparent to-amber-500/5 pointer-events-none" />

          <div className="flex items-center justify-around gap-4">
            {/* Home Team */}
            <div className="flex flex-col items-center gap-2 text-center flex-1">
              <img
                src={match.homeTeam.logoUrl}
                alt={match.homeTeam.name}
                className="w-16 h-16 rounded-full border-2 border-amber-500/40 p-1 object-cover bg-slate-900"
                referrerPolicy="no-referrer"
              />
              <span className="text-base font-black text-white">{match.homeTeam.name}</span>
            </div>

            {/* Score or VS */}
            <div className="flex flex-col items-center justify-center min-w-[100px]">
              {match.status === 'FINISHED' ? (
                <div className="flex items-center gap-3">
                  <span className="text-4xl font-black text-amber-400 font-serif">
                    {match.homeTeam.score}
                  </span>
                  <span className="text-xl font-bold text-slate-500">x</span>
                  <span className="text-4xl font-black text-amber-400 font-serif">
                    {match.awayTeam.score}
                  </span>
                </div>
              ) : (
                <span className="text-2xl font-black text-amber-400 font-serif">VS</span>
              )}
              <span className="text-[11px] font-bold text-slate-400 mt-1 uppercase">
                {match.status === 'FINISHED' ? 'Encerrado' : 'A Realizar'}
              </span>
            </div>

            {/* Away Team */}
            <div className="flex flex-col items-center gap-2 text-center flex-1">
              <img
                src={match.awayTeam.logoUrl}
                alt={match.awayTeam.name}
                className="w-16 h-16 rounded-full border-2 border-slate-700 p-1 object-cover bg-slate-900"
                referrerPolicy="no-referrer"
              />
              <span className="text-base font-black text-white">{match.awayTeam.name}</span>
            </div>
          </div>
        </div>

        {/* Metadata */}
        <div className="grid grid-cols-2 gap-4 text-xs font-semibold bg-slate-950/50 p-4 rounded-xl border border-slate-800">
          <div className="flex items-center gap-2 text-slate-300">
            <Calendar className="w-4 h-4 text-amber-400" />
            <span>
              {match.date} às {match.time}
            </span>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <MapPin className="w-4 h-4 text-amber-400" />
            <span className="truncate">{match.venue}</span>
          </div>
        </div>

        {/* Scorers */}
        {match.scorers && match.scorers.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase text-amber-400 tracking-wider">Gols da Partida:</h4>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
              {match.scorers.map((s, idx) => (
                <p key={idx} className="text-xs text-slate-200 font-medium flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-400" /> {s}
                </p>
              ))}
            </div>
          </div>
        )}

        {/* Summary */}
        {match.summary && (
          <div className="space-y-1.5">
            <h4 className="text-xs font-bold uppercase text-amber-400 tracking-wider">Resumo Técnico:</h4>
            <p className="text-xs text-slate-300 leading-relaxed bg-slate-950 p-3 rounded-xl border border-slate-800">
              {match.summary}
            </p>
          </div>
        )}

        {/* Action button */}
        <div className="pt-2 flex justify-end">
          <button
            onClick={onClose}
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-5 py-2 rounded-xl text-xs uppercase"
          >
            Fechar Janela
          </button>
        </div>
      </div>
    </div>
  );
};
