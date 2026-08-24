import React, { useState } from 'react';
import { Award, Shield, Instagram, Facebook, Youtube, Phone, Send, Check, UserPlus } from 'lucide-react';
import { CLUB_IMAGES } from '../data/mockData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenAthleteRegistration?: () => void;
  onOpenAdmin?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenAthleteRegistration, onOpenAdmin }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 3000);
      setNewsletterEmail('');
    }
  };

  return (
    <footer className="bg-[#050B14] text-slate-400 border-t border-slate-800 text-xs sm:text-sm">
      {/* Sponsor Banner */}
      <div className="border-b border-slate-800/80 py-6 bg-slate-950/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-[10px] uppercase font-bold text-amber-400/80 tracking-widest mb-4">
            Patrocinadores & Parceiros Oficiais do Oldboys FC
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-70 grayscale hover:grayscale-0 transition-all">
            <span className="font-serif font-black text-lg text-slate-300">CERVEJARIA VETERANA</span>
            <span className="font-serif font-black text-lg text-slate-300">CHURRASCARIA DO ZÉ</span>
            <span className="font-serif font-black text-lg text-slate-300">SPORT TECH OAK</span>
            <span className="font-serif font-black text-lg text-slate-300">SAÚDE & FISIO MASTER</span>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div
              onClick={() => onNavigate('inicio')}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <img
                src={CLUB_IMAGES.crest}
                alt="Oldboys FC Escudo"
                className="w-12 h-12 rounded-full border border-amber-500/50 p-0.5 object-cover"
                referrerPolicy="no-referrer"
              />
              <div>
                <span className="text-xl font-black text-white font-serif tracking-wider uppercase">
                  OLD BOYS <span className="text-amber-400">FC</span>
                </span>
                <p className="text-[10px] uppercase font-semibold text-blue-400">
                  Futebol Clube • Est. 17/12/2017
                </p>
              </div>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              Clube social e esportivo de futebol veterano. Promovendo a amizade, o bom futebol e a preservação das tradições do esporte há duas décadas.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#instagram"
                className="p-2 rounded-xl bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-slate-300 border border-slate-800 transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#facebook"
                className="p-2 rounded-xl bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-slate-300 border border-slate-800 transition-all"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#youtube"
                className="p-2 rounded-xl bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-slate-300 border border-slate-800 transition-all"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="#whatsapp"
                className="p-2 rounded-xl bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-slate-300 border border-slate-800 transition-all"
                aria-label="WhatsApp"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Sitemap Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-serif">Navegação</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('inicio')} className="hover:text-amber-400 transition-colors">
                  Início
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('noticias')} className="hover:text-amber-400 transition-colors">
                  Notícias & Informes
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('jogos')} className="hover:text-amber-400 transition-colors">
                  Jogos & Tabela
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('elenco')} className="hover:text-amber-400 transition-colors">
                  Elenco de Lendas
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('historia')} className="hover:text-amber-400 transition-colors">
                  Nossa História
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-serif">Serviços & Inscrições</h4>
            <ul className="space-y-2 text-xs">
              {onOpenAthleteRegistration && (
                <li>
                  <button
                    onClick={onOpenAthleteRegistration}
                    className="text-amber-400 font-bold hover:text-amber-300 transition-colors flex items-center gap-1.5"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    <span>Cadastro de Atleta</span>
                  </button>
                </li>
              )}
              <li>
                <button onClick={() => onNavigate('loja')} className="hover:text-amber-400 transition-colors">
                  Loja Oficial
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('socio')} className="hover:text-amber-400 transition-colors">
                  Seja Sócio Torcedor
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('socio')} className="hover:text-amber-400 transition-colors">
                  Sede Social & Locação
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter Form */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-serif">
              Boletim Informativo do Oldboys
            </h4>
            <p className="text-xs text-slate-400">
              Receba convites para churrascos, avisos de jogos e cupons de desconto em seu e-mail.
            </p>

            <form onSubmit={handleNewsletter} className="flex gap-2 pt-1">
              <input
                type="email"
                required
                placeholder="Seu e-mail preferido..."
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
              />
              <button
                type="submit"
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-3.5 py-2 rounded-xl text-xs flex items-center gap-1 shadow-md transition-colors"
              >
                {subscribed ? <Check className="w-4 h-4 text-slate-950" /> : <Send className="w-4 h-4" />}
              </button>
            </form>
            {subscribed && (
              <p className="text-[11px] text-emerald-400 font-bold">✓ E-mail cadastrado com sucesso!</p>
            )}
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 mt-12 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[11px]">
          <p>© 2017 - 2026 Old Boys Futebol Clube (17/12/2017). Todos os direitos reservados.</p>
          <div className="flex items-center gap-4">
            {onOpenAdmin && (
              <button
                onClick={onOpenAdmin}
                className="text-slate-400 hover:text-amber-400 font-bold flex items-center gap-1.5 transition-colors"
              >
                <Shield className="w-3.5 h-3.5 text-amber-400" />
                <span>Painel Administrativo</span>
              </button>
            )}
            <p>Desenvolvido para os apaixonados pelo futebol veterano.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
