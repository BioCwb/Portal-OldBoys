import React, { useState } from 'react';
import { X, Calendar, CheckCircle, Shield, Phone, MapPin } from 'lucide-react';

interface BookMatchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookMatchModal: React.FC<BookMatchModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    teamName: '',
    contactName: '',
    phone: '',
    email: '',
    preferredDate: '',
    venuePreference: 'Casa (Estádio do Oldboys)',
    notes: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-xl bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden p-6 sm:p-8 text-slate-100 space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Calendar className="w-6 h-6 text-amber-400" />
            <h3 className="text-xl font-black text-white font-serif">AGENDAR AMISTOSO COM OLDBOYS FC</h3>
          </div>
          <button
            onClick={handleClose}
            className="p-1.5 bg-slate-800 text-slate-400 hover:text-white rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="text-xs text-slate-300 leading-relaxed">
              Sua equipe de veteranos quer desafiar o Oldboys FC? Preencha os dados abaixo e nosso diretor de esportes entrará em contato para confirmar a data e arbitragem.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Nome da Sua Equipe *</label>
                <input
                  required
                  type="text"
                  placeholder="Ex: Real Master FC"
                  value={formData.teamName}
                  onChange={(e) => setFormData({ ...formData, teamName: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Nome do Responsável *</label>
                <input
                  required
                  type="text"
                  placeholder="Ex: Capitão Jorge"
                  value={formData.contactName}
                  onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">WhatsApp / Celular *</label>
                <input
                  required
                  type="tel"
                  placeholder="(11) 98888-7777"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Data Desejada *</label>
                <input
                  required
                  type="date"
                  value={formData.preferredDate}
                  onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Mando de Campo</label>
              <select
                value={formData.venuePreference}
                onChange={(e) => setFormData({ ...formData, venuePreference: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
              >
                <option value="Casa (Estádio do Oldboys)">Jogo em Casa (Campo do Oldboys FC)</option>
                <option value="Fora (Campo Adversário)">Jogo Fora (No Nosso Campo)</option>
                <option value="Campo Neutro">Campo Neutro</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Observações / Categoria (ex: 40+, 50+)</label>
              <textarea
                rows={3}
                placeholder="Informe a média de idade da sua equipe e outros detalhes..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black py-3.5 rounded-xl shadow-lg uppercase text-xs tracking-wider transition-all"
            >
              Enviar Solicitação de Amistoso
            </button>
          </form>
        ) : (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 bg-emerald-500/20 border-2 border-emerald-400 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-10 h-10" />
            </div>

            <h3 className="text-2xl font-black text-white font-serif">
              SOLICITAÇÃO RECEBIDA!
            </h3>

            <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
              Recebemos os dados do jogo contra <strong>{formData.teamName}</strong>. Nosso diretor de esportes entrará em contato via WhatsApp nas próximas 24 horas.
            </p>

            <button
              onClick={handleClose}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-8 py-3 rounded-xl text-xs uppercase shadow-lg"
            >
              Entendido
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
