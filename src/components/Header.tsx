import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Calendar, Phone, Award, Shield, Settings, UserPlus } from 'lucide-react';
import { CLUB_IMAGES } from '../data/mockData';

interface HeaderProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenBookMatch: () => void;
  onOpenAthleteRegistration?: () => void;
  onOpenAdmin?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  setActiveSection,
  cartCount,
  onOpenCart,
  onOpenBookMatch,
  onOpenAthleteRegistration,
  onOpenAdmin,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'inicio', label: 'Início' },
    { id: 'noticias', label: 'Notícias' },
    { id: 'jogos', label: 'Jogos & Tabela' },
    { id: 'elenco', label: 'Elenco' },
    { id: 'historia', label: 'Nossa História' },
    { id: 'loja', label: 'Loja Oficial' },
    { id: 'socio', label: 'Seja Sócio' },
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-blue-700 via-amber-500 to-blue-700 text-slate-950 text-xs font-bold py-1.5 px-4 text-center tracking-wide shadow-inner flex justify-between items-center max-w-full">
        <div className="hidden sm:flex items-center gap-2 mx-auto">
          <Award className="w-4 h-4 text-slate-950" />
          <span>OLD BOYS FUTEBOL CLUBE • FUNDADO EM 17/12/2017</span>
        </div>
        <span className="sm:hidden mx-auto font-bold">OLD BOYS FC (17/12/2017) • LOJA OFICIAL COM FRETE GRÁTIS!</span>
      </div>

      {/* Main Header */}
      <nav
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0B192C]/95 backdrop-blur-md shadow-2xl py-2.5 border-b border-amber-500/20'
            : 'bg-[#0B192C] py-3.5 border-b border-slate-800'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo Brand */}
          <div
            onClick={() => handleNavClick('inicio')}
            className="flex items-center gap-3 cursor-pointer group"
            id="header-brand-logo"
          >
            <div className="relative w-12 h-12 rounded-full p-0.5 bg-gradient-to-tr from-amber-400 via-blue-500 to-amber-500 shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform duration-300">
              <img
                src={CLUB_IMAGES.crest}
                alt="Old Boys Futebol Clube Logo Escudo"
                className="w-full h-full object-cover rounded-full bg-black"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl sm:text-2xl font-black tracking-wider text-white font-serif uppercase">
                  OLD BOYS <span className="text-amber-400">FC</span>
                </span>
              </div>
              <p className="text-[10px] uppercase font-semibold tracking-widest text-blue-400 -mt-1">
                Futebol Clube • Est. 17/12/2017
              </p>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  id={`nav-link-${item.id}`}
                  className={`px-3 py-2 text-sm font-medium transition-all duration-200 rounded-md relative ${
                    isActive
                      ? 'text-amber-400 font-bold bg-amber-500/10'
                      : 'text-slate-300 hover:text-amber-300 hover:bg-slate-800/50'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-amber-400 rounded-full shadow-[0_0_8px_rgba(251,191,36,0.8)]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Header Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Athlete Registration Button */}
            {onOpenAthleteRegistration && (
              <button
                onClick={onOpenAthleteRegistration}
                id="btn-cadastro-atleta-header"
                title="Cadastre-se para jogar no Old Boys FC"
                className="flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 text-xs font-black px-3 sm:px-3.5 py-2 rounded-lg shadow-md shadow-amber-500/20 transition-all hover:scale-105"
              >
                <UserPlus className="w-4 h-4" />
                <span className="hidden sm:inline">Quero Jogar</span>
                <span className="sm:hidden">Jogar</span>
              </button>
            )}

            {/* Admin Panel Button */}
            {onOpenAdmin && (
              <button
                onClick={onOpenAdmin}
                title="Acessar painel de administração"
                className="flex items-center gap-1.5 bg-gradient-to-r from-blue-600/30 to-amber-500/20 hover:from-blue-600/50 hover:to-amber-500/30 text-amber-300 hover:text-white text-xs font-bold px-2.5 sm:px-3 py-2 rounded-lg border border-blue-500/40 hover:border-amber-400/60 transition-all shadow-sm"
              >
                <Shield className="w-4 h-4 text-amber-400" />
                <span className="hidden md:inline">Admin</span>
              </button>
            )}

            {/* Agendar Amistoso Button */}
            <button
              onClick={onOpenBookMatch}
              id="btn-agendar-amistoso-header"
              className="hidden xl:flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-semibold px-3.5 py-2 rounded-lg border border-amber-500/30 transition-all hover:border-amber-400 shadow-sm hover:scale-[1.02]"
            >
              <Calendar className="w-4 h-4 text-amber-400" />
              <span>Agendar Amistoso</span>
            </button>

            {/* Shopping Cart Button */}
            <button
              onClick={onOpenCart}
              id="btn-cart-drawer-trigger"
              className="relative p-2.5 bg-slate-800/80 hover:bg-slate-700 text-white rounded-xl transition-all border border-slate-700 hover:border-amber-500/40 flex items-center justify-center group"
              title="Abrir carrinho de compras"
            >
              <ShoppingBag className="w-5 h-5 text-amber-400 group-hover:scale-110 transition-transform" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-black text-[11px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#0B192C] shadow-md animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="btn-mobile-menu-toggle"
              className="lg:hidden p-2 text-slate-300 hover:text-amber-400 rounded-lg hover:bg-slate-800 transition-colors"
              aria-label="Alternar Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0B192C] border-b border-amber-500/20 px-4 pt-3 pb-6 space-y-2 animate-fadeIn shadow-2xl">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-4 py-2.5 rounded-lg text-base font-semibold transition-colors flex items-center justify-between ${
                  activeSection === item.id
                    ? 'bg-amber-500/15 text-amber-400 border-l-4 border-amber-400'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-amber-300'
                }`}
              >
                <span>{item.label}</span>
                {activeSection === item.id && <span className="text-amber-400 text-xs font-bold">Ativo</span>}
              </button>
            ))}

            <div className="pt-3 border-t border-slate-800 flex flex-col gap-2">
              {onOpenAthleteRegistration && (
                <button
                  onClick={() => {
                    onOpenAthleteRegistration();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black py-3 rounded-lg flex items-center justify-center gap-2 shadow-md"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Cadastre-se como Atleta (Quero Jogar)</span>
                </button>
              )}
              {onOpenAdmin && (
                <button
                  onClick={() => {
                    onOpenAdmin();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold py-2.5 rounded-lg flex items-center justify-center gap-2 border border-blue-500/40"
                >
                  <Shield className="w-4 h-4 text-amber-400" />
                  <span>Painel de Administração</span>
                </button>
              )}
              <button
                onClick={() => {
                  onOpenBookMatch();
                  setMobileMenuOpen(false);
                }}
                className="w-full bg-slate-900 border border-amber-500/30 hover:bg-slate-800 text-amber-300 font-bold py-2.5 rounded-lg flex items-center justify-center gap-2 shadow-md"
              >
                <Calendar className="w-4 h-4" />
                <span>Agendar Amistoso com Oldboys FC</span>
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
