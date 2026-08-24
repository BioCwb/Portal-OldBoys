import React, { useState, useMemo } from 'react';
import { Calendar, Trophy, MapPin, CheckCircle, Clock, ChevronRight, Award, Shield } from 'lucide-react';
import { useClubData } from '../context/ClubDataContext';
import { Match, Championship } from '../types';
import { MatchDetailModal } from './MatchDetailModal';
import { calculateStandings } from '../utils/standingsUtils';

interface MatchesSectionProps {
  onOpenBookMatch: () => void;
}

export const MatchesSection: React.FC<MatchesSectionProps> = ({ onOpenBookMatch }) => {
  const { matchHistory, championships } = useClubData();
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [activeTab, setActiveTab] = useState<'historico' | 'tabela'>('historico');
  const [selectedChampId, setSelectedChampId] = useState<string>(championships.find(c => c.isActive)?.id || championships[0]?.id || '');

  // Dynamically find upcoming match from club data (or fallback)
  const upcomingMatch = matchHistory.find((m) => m.status === 'UPCOMING') || matchHistory[0];

  const activeChamp = useMemo(() => championships.find(c => c.id === selectedChampId), [championships, selectedChampId]);
  const calculatedStandings = useMemo(() => activeChamp ? calculateStandings(activeChamp) : [], [activeChamp]);

  return (
    <section id="jogos" className="py-16 lg:py-24 bg-[#0B192C] text-slate-100 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <Trophy className="w-3.5 h-3.5" />
            <span>Calendário & Desempenho</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black font-serif text-white tracking-tight">
            JOGOS & CLASSIFICAÇÃO
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Acompanhe o próximo duelo do Oldboys FC, confira os resultados dos jogos recentes e a tabela atualizada da competição.
          </p>
        </div>

        {/* Big Next Match Card */}
        {upcomingMatch ? (
        <div className="bg-gradient-to-br from-slate-900 via-[#0D1E36] to-slate-900 border-2 border-amber-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl mb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            
            {/* Match info left */}
            <div className="space-y-4 text-center lg:text-left flex-1">
              <span className="inline-block bg-amber-500 text-slate-950 font-black text-xs px-3 py-1 rounded-md uppercase tracking-wider shadow-md">
                Próximo Confronto Oficial
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white font-serif">
                {upcomingMatch?.competition || 'A definir'}
              </h3>
              <div className="space-y-2 text-xs sm:text-sm text-slate-300">
                <p className="flex items-center justify-center lg:justify-start gap-2 text-amber-400 font-semibold">
                  <Calendar className="w-4 h-4" />
                  <span>
                    {upcomingMatch?.date || '--/--/----'}
                    {upcomingMatch?.time ? ` às ${upcomingMatch.time}${upcomingMatch.time.includes('h') ? '' : 'h'}` : ''}
                  </span>
                </p>
                <p className="flex items-center justify-center lg:justify-start gap-2">
                  <MapPin className="w-4 h-4 text-amber-400" />
                  <span>{upcomingMatch?.venue || 'A definir'}</span>
                </p>
              </div>
            </div>

            {/* Teams Matchup Center */}
            <div className="flex items-center justify-center gap-6 sm:gap-10 py-4 px-6 bg-slate-950/80 rounded-2xl border border-slate-800 w-full lg:w-auto">
              {/* Home Team */}
              <div className="flex flex-col items-center gap-2 text-center min-w-[100px]">
                <img
                  src={upcomingMatch?.homeTeam?.logoUrl}
                  alt={upcomingMatch.homeTeam?.name || 'Mandante'}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-amber-500/50 p-1 object-cover bg-slate-900 shadow-lg"
                  referrerPolicy="no-referrer"
                />
                <span className="font-black text-sm sm:text-base text-white">{upcomingMatch.homeTeam?.name || 'Oldboys FC'}</span>
                <span className="text-[10px] uppercase font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded">Mandante</span>
              </div>

              {/* VS Divider */}
              <div className="flex flex-col items-center">
                <span className="text-2xl sm:text-3xl font-black text-amber-400 font-serif">VS</span>
                <span className="text-[10px] font-bold text-slate-400 mt-1 uppercase">{upcomingMatch?.time || '15:00'}</span>
              </div>

              {/* Away Team */}
              <div className="flex flex-col items-center gap-2 text-center min-w-[100px]">
                <img
                  src={upcomingMatch?.awayTeam?.logoUrl}
                  alt={upcomingMatch.awayTeam?.name || 'Visitante'}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-slate-700 p-1 object-cover bg-slate-900 shadow-lg"
                  referrerPolicy="no-referrer"
                />
                <span className="font-black text-sm sm:text-base text-white">{upcomingMatch.awayTeam?.name || 'Adversário'}</span>
                <span className="text-[10px] uppercase font-bold text-slate-400 bg-slate-800 px-2 py-0.5 rounded">Visitante</span>
              </div>
            </div>

            {/* Ticket & Book CTA Right */}
            <div className="flex flex-col gap-3 w-full sm:w-auto">
              <button
                onClick={onOpenBookMatch}
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black px-6 py-3.5 rounded-xl shadow-lg transition-all text-sm uppercase tracking-wider text-center"
              >
                Garantir Entrada VIP
              </button>
              <button
                onClick={() => setSelectedMatch(upcomingMatch)}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold px-6 py-3 rounded-xl border border-slate-700 text-xs text-center transition-colors"
              >
                Detalhes da Partida
              </button>
            </div>

          </div>
        </div>

                ) : (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-12 text-center shadow-xl mb-12">
            <Trophy className="w-16 h-16 text-slate-700 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Nenhum jogo oficial agendado</h3>
            <p className="text-slate-400 max-w-md mx-auto">Acompanhe as nossas redes sociais ou fique atento ao site para novidades sobre as próximas partidas do Oldboys FC.</p>
          </div>
        )}

        {/* View Switcher Tabs (Histórico vs Tabela) */}
        <div className="flex justify-center mb-8">
          <div className="bg-slate-900 p-1.5 rounded-2xl border border-slate-800 inline-flex gap-2">
            <button
              onClick={() => setActiveTab('historico')}
              className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'historico'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Histórico & Compromissos
            </button>
            <button
              onClick={() => setActiveTab('tabela')}
              className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'tabela'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Tabela de Classificação
            </button>
          </div>
        </div>

        {/* Tab 1: Match History Grid */}
        {activeTab === 'historico' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fadeIn">
            {matchHistory.map((m) => (
              <div
                key={m.id}
                onClick={() => setSelectedMatch(m)}
                className="group cursor-pointer bg-slate-900 border border-slate-800 hover:border-amber-500/40 rounded-2xl p-5 shadow-lg transition-all hover:-translate-y-1"
              >
                <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-amber-400">{m.competition}</span>
                    {m.status === 'UPCOMING' && (
                      <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/40">
                        Agendado
                      </span>
                    )}
                    {m.status === 'LIVE' && (
                      <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40 animate-pulse">
                        Ao Vivo
                      </span>
                    )}
                  </div>
                  <span className="text-slate-400 font-medium">
                    {m.date} {m.time ? `• ${m.time}` : ''}
                  </span>
                </div>

                <div className="py-4 flex items-center justify-between gap-4">
                  {/* Home */}
                  <div className="flex items-center gap-3 flex-1">
                    <img
                      src={m.homeTeam.logoUrl}
                      alt={m.homeTeam.name}
                      className="w-10 h-10 rounded-full border border-slate-700 bg-slate-950 p-0.5 object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <span className="font-bold text-sm text-white">{m.homeTeam.name}</span>
                  </div>

                  {/* Score or VS */}
                  <div className="bg-slate-950 px-4 py-2 rounded-xl border border-slate-800 flex items-center gap-2">
                    {m.status === 'FINISHED' ? (
                      <>
                        <span className="text-xl font-black text-amber-400 font-serif">{m.homeTeam.score ?? 0}</span>
                        <span className="text-xs font-bold text-slate-500">-</span>
                        <span className="text-xl font-black text-amber-400 font-serif">{m.awayTeam.score ?? 0}</span>
                      </>
                    ) : (
                      <span className="text-sm font-black text-amber-400 font-serif px-2">VS</span>
                    )}
                  </div>

                  {/* Away */}
                  <div className="flex items-center justify-end gap-3 flex-1 text-right">
                    <span className="font-bold text-sm text-white">{m.awayTeam.name}</span>
                    <img
                      src={m.awayTeam.logoUrl}
                      alt={m.awayTeam.name}
                      className="w-10 h-10 rounded-full border border-slate-700 bg-slate-950 p-0.5 object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                  <span className="truncate">{m.venue}</span>
                  <span className="text-amber-400 font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    {m.status === 'FINISHED' ? 'Ver Súmula' : 'Ver Detalhes'} <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: League Standings Table */}
        {activeTab === 'tabela' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl animate-fadeIn">
            {championships.length > 0 ? (
              <>
                <div className="p-4 sm:p-6 bg-slate-950 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    {championships.length > 1 ? (
                      <select 
                        value={selectedChampId} 
                        onChange={(e) => setSelectedChampId(e.target.value)}
                        className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white font-bold text-sm sm:text-base focus:ring-2 focus:ring-amber-500 outline-none"
                      >
                        {championships.map(c => <option key={c.id} value={c.id}>{c.name} {c.year}</option>)}
                      </select>
                    ) : (
                      <>
                        <h3 className="text-lg font-bold text-white">{activeChamp?.name}</h3>
                        <p className="text-xs text-slate-400">Temporada {activeChamp?.year} • Tabela Oficial</p>
                      </>
                    )}
                  </div>
                  <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full font-bold flex items-center gap-1.5">
                    <Trophy className="w-3.5 h-3.5" /> 1º Lugar: {calculatedStandings[0]?.teamName || '-'}
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-slate-950/80 text-slate-400 uppercase font-bold text-[11px] tracking-wider border-b border-slate-800">
                      <tr>
                        <th className="p-4 text-center">Pos</th>
                        <th className="p-4">Clube</th>
                        <th className="p-4 text-center">PTS</th>
                        <th className="p-4 text-center">J</th>
                        <th className="p-4 text-center">V</th>
                        <th className="p-4 text-center">E</th>
                        <th className="p-4 text-center">D</th>
                        <th className="p-4 text-center hidden sm:table-cell">GP</th>
                        <th className="p-4 text-center hidden sm:table-cell">GC</th>
                        <th className="p-4 text-center">SG</th>
                        <th className="p-4 text-center hidden md:table-cell">Forma</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 font-medium">
                      {calculatedStandings.map((row) => {
                        const isOldboys = row.teamName.toLowerCase().includes('oldboys');
                        return (
                          <tr
                            key={row.teamId}
                            className={`transition-colors ${
                              isOldboys ? 'bg-amber-500/10 hover:bg-amber-500/15 font-bold' : 'hover:bg-slate-800/40'
                            }`}
                          >
                            <td className="p-4 text-center">
                              <span
                                className={`w-6 h-6 rounded-full inline-flex items-center justify-center text-xs font-black ${
                                  row.position === 1
                                    ? 'bg-amber-500 text-slate-950'
                                    : row.position <= 3
                                    ? 'bg-slate-800 text-amber-400'
                                    : 'text-slate-400'
                                }`}
                              >
                                {row.position}
                              </span>
                            </td>
                            <td className="p-4 flex items-center gap-3">
                              {row.logoUrl && (
                                <img
                                  src={row.logoUrl}
                                  alt={row.teamName}
                                  className="w-7 h-7 rounded-full object-cover border border-slate-700 bg-slate-950 p-0.5"
                                  referrerPolicy="no-referrer"
                                />
                              )}
                              <span className={isOldboys ? 'text-amber-400 font-extrabold text-base' : 'text-white'}>
                                {row.teamName}
                              </span>
                            </td>
                            <td className="p-4 text-center font-black text-amber-400 text-base">{row.points}</td>
                            <td className="p-4 text-center">{row.played}</td>
                            <td className="p-4 text-center text-emerald-400">{row.wins}</td>
                            <td className="p-4 text-center text-amber-300">{row.draws}</td>
                            <td className="p-4 text-center text-rose-400">{row.losses}</td>
                            <td className="p-4 text-center hidden sm:table-cell">{row.goalsFor}</td>
                            <td className="p-4 text-center hidden sm:table-cell">{row.goalsAgainst}</td>
                            <td className="p-4 text-center font-bold">
                              {row.goalDifference > 0 ? `+${row.goalDifference}` : row.goalDifference}
                            </td>
                            <td className="p-4 text-center hidden md:table-cell">
                              <div className="flex items-center justify-center gap-1">
                                {row.form.length > 0 ? row.form.map((f, i) => (
                                  <span
                                    key={i}
                                    className={`w-5 h-5 rounded text-[10px] font-black flex items-center justify-center ${
                                      f === 'W'
                                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                                        : f === 'D'
                                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                                        : 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                                    }`}
                                  >
                                    {f}
                                  </span>
                                )) : <span className="text-slate-500">-</span>}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                      {calculatedStandings.length === 0 && (
                        <tr>
                          <td colSpan={11} className="p-8 text-center text-slate-400 border-t border-slate-800">
                            Nenhuma partida registrada neste campeonato ainda.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </>
            ) : (
              <div className="p-12 text-center text-slate-400 bg-slate-900 border border-dashed border-slate-800 m-6 rounded-2xl">
                <Trophy className="w-12 h-12 mx-auto mb-3 opacity-50 text-slate-500" />
                <p>Nenhum campeonato ativo no momento.</p>
              </div>
            )}
          </div>
        )}

      </div>

      {/* Match Detail Modal */}
      <MatchDetailModal match={selectedMatch} onClose={() => setSelectedMatch(null)} />
    </section>
  );
};
