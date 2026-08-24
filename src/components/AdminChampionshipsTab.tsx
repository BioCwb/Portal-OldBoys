import React, { useState } from 'react';
import { useClubData } from '../context/ClubDataContext';
import { Championship, ChampionshipTeam, ChampionshipMatch } from '../types';
import { Plus, Edit2, Trash2, X, Save, Trophy, Users, CalendarDays, Check, LayoutList, ChevronRight, XCircle } from 'lucide-react';
import { CLUB_IMAGES } from '../data/mockData';

export const AdminChampionshipsTab: React.FC = () => {
  const { championships, addChampionship, updateChampionship, deleteChampionship } = useClubData();

  const [editingChamp, setEditingChamp] = useState<Championship | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [year, setYear] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [teams, setTeams] = useState<ChampionshipTeam[]>([]);
  const [matches, setMatches] = useState<ChampionshipMatch[]>([]);

  // Team Form
  const [newTeamName, setNewTeamName] = useState('');
  
  // Match Form
  const [isCreatingMatch, setIsCreatingMatch] = useState(false);
  const [matchRound, setMatchRound] = useState<number>(1);
  const [matchHomeTeamId, setMatchHomeTeamId] = useState('');
  const [matchAwayTeamId, setMatchAwayTeamId] = useState('');
  const [matchHomeScore, setMatchHomeScore] = useState<number | ''>('');
  const [matchAwayScore, setMatchAwayScore] = useState<number | ''>('');
  const [matchDate, setMatchDate] = useState('');

  const openCreate = () => {
    setIsCreating(true);
    setName('');
    setYear(new Date().getFullYear().toString());
    setIsActive(true);
    setTeams([{ id: 'oldboys-fc', name: 'Oldboys FC', logoUrl: CLUB_IMAGES.crest }]);
    setMatches([]);
    setEditingChamp(null);
  };

  const openEdit = (champ: Championship) => {
    setEditingChamp(champ);
    setName(champ.name);
    setYear(champ.year);
    setIsActive(champ.isActive);
    setTeams(champ.teams || []);
    setMatches(champ.matches || []);
    setIsCreating(false);
  };

  const handleSave = () => {
    if (!name.trim()) return;
    const champData = { name, year, isActive, teams, matches };
    if (editingChamp) {
      updateChampionship(editingChamp.id, champData);
    } else {
      addChampionship(champData);
    }
    closeForm();
  };

  const closeForm = () => {
    setIsCreating(false);
    setEditingChamp(null);
  };

  const addTeam = () => {
    if (!newTeamName.trim()) return;
    setTeams([...teams, { id: `t-${Date.now()}`, name: newTeamName }]);
    setNewTeamName('');
  };

  const removeTeam = (id: string) => {
    if (id === 'oldboys-fc') return; // protect main team
    setTeams(teams.filter(t => t.id !== id));
    // also remove matches for this team?
    setMatches(matches.filter(m => m.homeTeamId !== id && m.awayTeamId !== id));
  };

  const saveMatch = () => {
    if (!matchHomeTeamId || !matchAwayTeamId) return;
    const newMatch: ChampionshipMatch = {
      id: `cm-${Date.now()}`,
      homeTeamId: matchHomeTeamId,
      awayTeamId: matchAwayTeamId,
      homeScore: matchHomeScore === '' ? undefined : Number(matchHomeScore),
      awayScore: matchAwayScore === '' ? undefined : Number(matchAwayScore),
      status: matchHomeScore !== '' && matchAwayScore !== '' ? 'FINISHED' : 'SCHEDULED',
      date: matchDate || new Date().toLocaleDateString('pt-BR'),
      round: matchRound
    };
    setMatches([...matches, newMatch]);
    setIsCreatingMatch(false);
    setMatchHomeScore('');
    setMatchAwayScore('');
  };

  const removeMatch = (id: string) => {
    setMatches(matches.filter(m => m.id !== id));
  };

  const getTeamName = (id: string) => teams.find(t => t.id === id)?.name || 'Unknown';

  if (isCreating || editingChamp) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
           <h3 className="text-lg font-black text-white font-serif uppercase tracking-wider">
             {editingChamp ? 'Editar Campeonato' : 'Novo Campeonato'}
           </h3>
           <button onClick={closeForm} className="text-slate-400 hover:text-white p-2">
             <X className="w-6 h-6" />
           </button>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 space-y-8">
          {/* Config Básica */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-amber-500 uppercase">1. Detalhes</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">Nome do Campeonato</label>
                  <input type="text" value={name} onChange={e => setName(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-sm" placeholder="Ex: Copa Master 2026" />
               </div>
               <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">Ano / Temporada</label>
                  <input type="text" value={year} onChange={e => setYear(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-sm" placeholder="2026" />
               </div>
               <div className="col-span-full">
                  <label className="flex items-center gap-3 p-4 bg-slate-950 border border-slate-800 rounded-xl cursor-pointer hover:bg-slate-800/50 transition-colors">
                    <input type="checkbox" checked={isActive} onChange={e => setIsActive(e.target.checked)} className="w-5 h-5 rounded border-slate-700 bg-slate-900 text-amber-500 focus:ring-amber-500 focus:ring-offset-slate-950" />
                    <div>
                      <span className="block text-sm font-bold text-white">Campeonato Ativo</span>
                      <span className="block text-xs text-slate-400">Campeonatos ativos aparecem na tela principal de Jogos para a torcida.</span>
                    </div>
                  </label>
               </div>
            </div>
          </div>

          <hr className="border-slate-800" />

          {/* Times */}
          <div className="space-y-4">
             <h4 className="text-sm font-bold text-amber-500 uppercase">2. Times Participantes</h4>
             <div className="flex gap-2">
               <input type="text" value={newTeamName} onChange={e => setNewTeamName(e.target.value)} onKeyDown={e => e.key === 'Enter' && addTeam()} className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-sm" placeholder="Nome do time adversário..." />
               <button onClick={addTeam} className="bg-slate-800 hover:bg-slate-700 text-white font-bold px-4 rounded-xl text-xs uppercase flex items-center gap-2 transition-colors">
                  <Plus className="w-4 h-4" /> Add
               </button>
             </div>
             <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {teams.map(t => (
                  <div key={t.id} className="flex items-center justify-between p-3 bg-slate-950 border border-slate-800 rounded-xl group">
                    <span className="text-sm font-bold text-slate-300 truncate">{t.name}</span>
                    {t.id !== 'oldboys-fc' && (
                      <button onClick={() => removeTeam(t.id)} className="text-red-500 opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-red-500/20 rounded-md">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ))}
             </div>
          </div>

          <hr className="border-slate-800" />

          {/* Jogos & Resultados */}
          <div className="space-y-4">
             <div className="flex items-center justify-between">
               <h4 className="text-sm font-bold text-amber-500 uppercase">3. Tabela de Jogos</h4>
               {!isCreatingMatch && (
                  <button onClick={() => setIsCreatingMatch(true)} className="text-amber-500 hover:text-amber-400 text-xs font-bold uppercase flex items-center gap-1">
                    <Plus className="w-3.5 h-3.5" /> Lançar Resultado
                  </button>
               )}
             </div>

             {isCreatingMatch && (
               <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 mb-4">
                  <div className="flex justify-between items-center mb-4 pb-3 border-b border-slate-800/50">
                    <span className="text-sm font-bold text-white uppercase">Novo Jogo</span>
                    <button onClick={() => setIsCreatingMatch(false)}><X className="w-4 h-4 text-slate-500 hover:text-white" /></button>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-3 items-end">
                     <div className="col-span-2 md:col-span-1">
                        <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">Rodada</label>
                        <input type="number" min="1" value={matchRound} onChange={e => setMatchRound(Number(e.target.value))} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm text-center" />
                     </div>
                     <div className="col-span-2 md:col-span-1">
                        <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">Data</label>
                        <input type="text" value={matchDate} onChange={e => setMatchDate(e.target.value)} placeholder="DD/MM/YYYY" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm text-center" />
                     </div>
                  </div>
                  <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
                     <div className="flex-1 w-full flex items-center gap-2">
                        <select value={matchHomeTeamId} onChange={e => setMatchHomeTeamId(e.target.value)} className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2.5 text-white text-sm font-bold">
                           <option value="">Mandante</option>
                           {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                        </select>
                        <input type="number" min="0" value={matchHomeScore} onChange={e => setMatchHomeScore(e.target.value === '' ? '' : Number(e.target.value))} placeholder="Gols" className="w-16 bg-slate-900 border border-slate-700 rounded-lg px-2 py-2.5 text-white text-sm text-center font-black" />
                     </div>
                     <span className="text-slate-500 font-black">X</span>
                     <div className="flex-1 w-full flex items-center gap-2">
                        <input type="number" min="0" value={matchAwayScore} onChange={e => setMatchAwayScore(e.target.value === '' ? '' : Number(e.target.value))} placeholder="Gols" className="w-16 bg-slate-900 border border-slate-700 rounded-lg px-2 py-2.5 text-white text-sm text-center font-black" />
                        <select value={matchAwayTeamId} onChange={e => setMatchAwayTeamId(e.target.value)} className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2.5 text-white text-sm font-bold text-right">
                           <option value="">Visitante</option>
                           {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                        </select>
                     </div>
                  </div>
                  <div className="mt-5 flex justify-end">
                     <button onClick={saveMatch} className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-2 rounded-lg text-xs uppercase flex items-center gap-2">
                        <Check className="w-4 h-4" /> Salvar Jogo
                     </button>
                  </div>
               </div>
             )}

             <div className="space-y-2">
               {matches.sort((a,b) => (b.round||0) - (a.round||0)).map(m => (
                 <div key={m.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-slate-950 border border-slate-800/60 rounded-xl gap-4">
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-black uppercase bg-slate-800 text-slate-400 px-2 py-1 rounded">R{m.round}</span>
                      <span className="text-xs text-slate-500">{m.date}</span>
                    </div>
                    <div className="flex-1 flex items-center justify-center gap-4">
                      <span className={`text-sm font-bold truncate flex-1 text-right ${m.homeTeamId === 'oldboys-fc' ? 'text-amber-500' : 'text-slate-300'}`}>{getTeamName(m.homeTeamId)}</span>
                      <div className="flex items-center gap-2 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
                        <span className="text-sm font-black text-white w-5 text-center">{m.homeScore ?? '-'}</span>
                        <span className="text-xs text-slate-600">x</span>
                        <span className="text-sm font-black text-white w-5 text-center">{m.awayScore ?? '-'}</span>
                      </div>
                      <span className={`text-sm font-bold truncate flex-1 text-left ${m.awayTeamId === 'oldboys-fc' ? 'text-amber-500' : 'text-slate-300'}`}>{getTeamName(m.awayTeamId)}</span>
                    </div>
                    <button onClick={() => removeMatch(m.id)} className="text-red-500 p-2 hover:bg-red-500/10 rounded-lg transition-colors self-end sm:self-auto">
                      <Trash2 className="w-4 h-4" />
                    </button>
                 </div>
               ))}
               {matches.length === 0 && !isCreatingMatch && (
                 <p className="text-xs text-slate-500 text-center py-6 border border-dashed border-slate-800 rounded-xl">Nenhum jogo lançado ainda. Adicione resultados para gerar a classificação.</p>
               )}
             </div>
          </div>
          
          <div className="pt-6 border-t border-slate-800 flex justify-end gap-3">
             <button onClick={closeForm} className="px-6 py-3 rounded-xl text-xs font-bold text-white bg-slate-800 hover:bg-slate-700 uppercase">Cancelar</button>
             <button onClick={handleSave} className="px-6 py-3 rounded-xl text-xs font-black text-slate-950 bg-amber-500 hover:bg-amber-400 uppercase flex items-center gap-2">
               <Save className="w-4 h-4" /> Salvar Campeonato
             </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-black text-white font-serif uppercase tracking-wider flex items-center gap-2 mb-1">
            <Trophy className="w-5 h-5 text-amber-500" />
            Campeonatos & Classificação
          </h3>
          <p className="text-xs text-slate-400">Gerencie tabelas de campeonatos, times e lance os resultados para atualizar a classificação automaticamente.</p>
        </div>
        <button
          onClick={openCreate}
          className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-lg shadow-amber-500/20 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Novo Campeonato</span>
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {championships.map((champ) => (
          <div key={champ.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden group">
             {champ.isActive && (
              <div className="absolute top-0 right-0 bg-green-500 text-white text-[10px] font-black px-4 py-1.5 rounded-bl-2xl z-10 shadow-lg flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
                ATIVO
              </div>
            )}
            <div className="mb-6">
              <h4 className="text-xl font-black text-white mb-1.5 font-serif">{champ.name}</h4>
              <p className="text-sm text-amber-400 font-bold">Temporada {champ.year}</p>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-slate-300 mb-6 bg-slate-950/50 p-4 rounded-xl border border-slate-800/50">
               <div className="flex flex-col gap-1">
                  <span className="text-[10px] text-slate-500 uppercase font-bold">Times</span>
                  <div className="flex items-center gap-2 font-black text-white"><Users className="w-4 h-4 text-amber-500"/> {champ.teams?.length || 0}</div>
               </div>
               <div className="w-px h-8 bg-slate-800"></div>
               <div className="flex flex-col gap-1">
                  <span className="text-[10px] text-slate-500 uppercase font-bold">Jogos Lançados</span>
                  <div className="flex items-center gap-2 font-black text-white"><CalendarDays className="w-4 h-4 text-blue-500"/> {champ.matches?.length || 0}</div>
               </div>
            </div>

            <div className="flex items-center gap-3">
               <button onClick={() => openEdit(champ)} className="flex-1 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold uppercase py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2">
                 <LayoutList className="w-4 h-4" /> Ver Tabela & Editar
               </button>
               <button onClick={() => deleteChampionship(champ.id)} className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-red-500 hover:bg-red-500/10 transition-colors">
                 <Trash2 className="w-4 h-4" />
               </button>
            </div>
          </div>
        ))}
        
        {championships.length === 0 && (
          <div className="col-span-full py-16 flex flex-col items-center justify-center text-slate-500 bg-slate-900/50 rounded-3xl border-2 border-dashed border-slate-800">
            <Trophy className="w-12 h-12 mb-4 opacity-50" />
            <p className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-2">Nenhum campeonato criado</p>
            <p className="text-xs max-w-md text-center">Crie o primeiro campeonato, adicione os times da liga e comece a registrar os resultados para gerar a tabela de classificação oficial.</p>
          </div>
        )}
      </div>
    </div>
  );
};
