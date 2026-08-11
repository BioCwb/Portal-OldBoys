import React, { useState } from 'react';
import { Award, Check, Crown, Star, Shield, Phone, Mail, MapPin } from 'lucide-react';
import { MEMBERSHIP_PLANS } from '../data/mockData';
import { MembershipPlan } from '../types';

export const MembershipSection: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState<MembershipPlan | null>(null);
  const [joinedSuccess, setJoinedSuccess] = useState(false);

  const handleSubscribe = (plan: MembershipPlan) => {
    setSelectedPlan(plan);
  };

  const handleConfirmSubscription = (e: React.FormEvent) => {
    e.preventDefault();
    setJoinedSuccess(true);
    setTimeout(() => {
      setJoinedSuccess(false);
      setSelectedPlan(null);
    }, 3000);
  };

  return (
    <section id="socio" className="py-16 lg:py-24 bg-[#0B192C] text-slate-100 border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <Crown className="w-3.5 h-3.5 text-amber-400" />
            <span>Programa Oficial de Sócios</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black font-serif text-white tracking-tight">
            SEJA SÓCIO TORCEDOR E APOIE O OLDBOYS FC
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Sua contribuição fortalece nosso futebol, mantém a infraestrutura do clube e lhe garante benefícios exclusivos como entradas gratuitas, churrascos e descontos na Loja Oficial.
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 items-stretch">
          {MEMBERSHIP_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative bg-slate-900 border rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl transition-all duration-300 hover:-translate-y-2 ${
                plan.recommended
                  ? 'border-2 border-amber-400 shadow-amber-500/20'
                  : 'border-slate-800 hover:border-amber-500/30'
              }`}
            >
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 text-[11px] font-black uppercase px-4 py-1 rounded-full shadow-md tracking-wider">
                  ★ Mais Recomendado ★
                </div>
              )}

              <div className="space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase text-amber-400 tracking-wider">
                    {plan.badge}
                  </span>
                  <h3 className="text-2xl font-black text-white font-serif">{plan.name}</h3>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-3xl sm:text-4xl font-black text-amber-400 font-serif">
                    R$ {plan.priceMonthly.toFixed(2)}
                  </span>
                  <span className="text-xs text-slate-400 font-semibold">/ mês</span>
                </div>

                <ul className="space-y-3 pt-4 border-t border-slate-800 text-xs sm:text-sm text-slate-300">
                  {plan.benefits.map((b, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <div className="w-4 h-4 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </div>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <button
                  onClick={() => handleSubscribe(plan)}
                  id={`btn-socio-plan-${plan.id}`}
                  className={`w-full py-3.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all shadow-md ${
                    plan.recommended
                      ? 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 shadow-amber-500/20'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700'
                  }`}
                >
                  Assinar {plan.name}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Club Sede Social & Contact Box */}
        <div className="bg-gradient-to-r from-slate-900 via-[#0D1E36] to-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-4 text-left">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
                Sede Social & Complexo Esportivo
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white font-serif">
                VENHA CONHECER A CASA DO OLDBOYS FC
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Nossa sede conta com campo society iluminado de grama sintética premium, campo oficial de grama natural, salão de festas climatizado para resenhas, lanchonete e vestiários completos.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300 font-semibold pt-2">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Av. das Lendas Esportivas, 1050 - Parque Central</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>WhatsApp da Sede: (11) 97777-2005</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>contato@oldboysfc.com.br</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>CNPJ: 05.200.505/0001-20</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-950 p-6 rounded-2xl border border-slate-800 text-center space-y-3">
              <span className="text-xs uppercase font-extrabold text-amber-400 block">Horário de Funcionamento</span>
              <div className="space-y-1 text-xs text-slate-300 font-medium">
                <p>Segunda a Sexta: 17h00 às 23h00</p>
                <p>Sábados e Domingos: 08h00 às 20h00</p>
                <p className="text-amber-300 font-bold pt-1">★ Churrasco Aberto aos Sócios nos Finais de Semana ★</p>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Subscription Modal */}
      {selectedPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-md bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl p-6 text-slate-100 space-y-4">
            {!joinedSuccess ? (
              <>
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <h3 className="text-lg font-black text-white font-serif">
                    Assinar {selectedPlan.name}
                  </h3>
                  <button
                    onClick={() => setSelectedPlan(null)}
                    className="text-slate-400 hover:text-white"
                  >
                    ✕
                  </button>
                </div>

                <div className="bg-slate-950 p-3 rounded-xl text-center border border-slate-800">
                  <span className="text-xs text-slate-400">Valor da Mensalidade:</span>
                  <span className="block text-2xl font-black text-amber-400 font-serif">
                    R$ {selectedPlan.priceMonthly.toFixed(2)}
                  </span>
                </div>

                <form onSubmit={handleConfirmSubscription} className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Nome Completo</label>
                    <input
                      required
                      type="text"
                      placeholder="Ex: Roberto Alencar"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">CPF</label>
                    <input
                      required
                      type="text"
                      placeholder="000.000.000-00"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">WhatsApp</label>
                    <input
                      required
                      type="tel"
                      placeholder="(11) 99999-9999"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-black py-3 rounded-xl text-xs uppercase shadow-lg mt-2"
                  >
                    Confirmar Matrícula de Sócio
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center py-6 space-y-3">
                <Star className="w-12 h-12 text-amber-400 fill-amber-400 mx-auto animate-bounce" />
                <h4 className="text-xl font-black text-white font-serif">BEM-VINDO À FAMÍLIA!</h4>
                <p className="text-xs text-slate-300">
                  Você agora é oficialmente sócio do Oldboys FC! Enviamos sua carteirinha digital no WhatsApp.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
