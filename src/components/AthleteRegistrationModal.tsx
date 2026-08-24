import React, { useState } from 'react';
import {
  X,
  UserPlus,
  CheckCircle,
  Shield,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Award,
  Sparkles,
  Send,
} from 'lucide-react';
import { useClubData } from '../context/ClubDataContext';
import { ImageUploadField } from './ImageUploadField';
import { AthleteApplication } from '../types';

interface AthleteRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AthleteRegistrationModal: React.FC<AthleteRegistrationModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { submitAthleteApplication } = useClubData();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedApp, setSubmittedApp] = useState<AthleteApplication | null>(null);

  const [formData, setFormData] = useState({
    fullName: '',
    nickname: '',
    age: 38,
    birthDate: '',
    phone: '',
    email: '',
    city: '',
    position: 'Meio-Campo' as AthleteApplication['position'],
    preferredFoot: 'Destro' as AthleteApplication['preferredFoot'],
    preferredNumber: 10,
    photoUrl: '',
    experience: '',
    agreedTerms: false,
  });

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.agreedTerms) {
      alert('Por favor, confirme que você declara estar apto para a prática esportiva.');
      return;
    }

    setIsSubmitting(true);
    try {
      const appId = await submitAthleteApplication({
        fullName: formData.fullName.trim(),
        nickname: formData.nickname.trim() || formData.fullName.trim().split(' ')[0],
        age: Number(formData.age),
        birthDate: formData.birthDate || undefined,
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        city: formData.city.trim() || 'Região Metropolitana',
        position: formData.position,
        preferredFoot: formData.preferredFoot,
        preferredNumber: Number(formData.preferredNumber) || undefined,
        photoUrl: formData.photoUrl || undefined,
        experience: formData.experience.trim() || 'Sem observações adicionais.',
      });

      setSubmittedApp({
        id: appId,
        fullName: formData.fullName,
        nickname: formData.nickname || formData.fullName.split(' ')[0],
        age: Number(formData.age),
        birthDate: formData.birthDate,
        phone: formData.phone,
        email: formData.email,
        city: formData.city,
        position: formData.position,
        preferredFoot: formData.preferredFoot,
        preferredNumber: Number(formData.preferredNumber),
        photoUrl: formData.photoUrl,
        experience: formData.experience,
        status: 'PENDING',
        submittedAt: 'Agora mesmo',
      });
    } catch (err) {
      console.error(err);
      alert('Houve um erro ao enviar seu cadastro. Tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedApp(null);
    setFormData({
      fullName: '',
      nickname: '',
      age: 38,
      birthDate: '',
      phone: '',
      email: '',
      city: '',
      position: 'Meio-Campo',
      preferredFoot: 'Destro',
      preferredNumber: 10,
      photoUrl: '',
      experience: '',
      agreedTerms: false,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden my-6 text-slate-100 flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-slate-950 via-slate-900 to-amber-950/40 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <UserPlus className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-black text-white tracking-wide font-serif flex items-center gap-2">
                CADASTRO DE ATLETA
                <span className="text-[10px] uppercase font-sans tracking-widest bg-amber-500/20 text-amber-400 px-2 py-0.5 rounded-full border border-amber-500/30">
                  Seletiva Oldboys
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                Preencha seus dados para avaliação e aprovação da diretoria
              </p>
            </div>
          </div>
          <button
            onClick={handleReset}
            className="p-2 bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {!submittedApp ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Notice Banner */}
              <div className="p-3.5 bg-amber-500/10 border border-amber-500/25 rounded-2xl flex items-start gap-3">
                <Shield className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <p className="text-xs text-amber-200/90 leading-relaxed">
                  Todos os cadastros enviados entram na fila de avaliação do{' '}
                  <strong className="text-amber-400">Painel do Administrador</strong>. Após a
                  aprovação pelo ADM, seu perfil será integrado automaticamente ao elenco oficial do
                  clube!
                </p>
              </div>

              {/* Informações Pessoais */}
              <div className="space-y-3">
                <h4 className="text-xs font-black uppercase text-amber-400 tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  1. Dados Pessoais & Contato
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      Nome Completo *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Ex: Carlos Eduardo de Souza"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      Apelido em Campo
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: Edu, Muralha, Canhão"
                      value={formData.nickname}
                      onChange={(e) => setFormData({ ...formData, nickname: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      Idade (Anos) *
                    </label>
                    <input
                      required
                      type="number"
                      min="16"
                      max="85"
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: Number(e.target.value) })}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl px-3.5 py-2.5 text-xs text-amber-400 font-extrabold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      Data de Nascimento
                    </label>
                    <input
                      type="date"
                      value={formData.birthDate}
                      onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      Cidade / Bairro *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Ex: Belo Horizonte / MG"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1 flex items-center gap-1.5">
                      <Phone className="w-3 h-3 text-green-400" />
                      WhatsApp / Celular *
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="(31) 98765-4321"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1 flex items-center gap-1.5">
                      <Mail className="w-3 h-3 text-amber-400" />
                      E-mail *
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="seu.email@exemplo.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Informações Esportivas */}
              <div className="space-y-3 pt-3 border-t border-slate-800">
                <h4 className="text-xs font-black uppercase text-amber-400 tracking-wider flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5" />
                  2. Características de Jogo & Posição
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      Posição Principal *
                    </label>
                    <select
                      value={formData.position}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          position: e.target.value as AthleteApplication['position'],
                        })
                      }
                      className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl px-3 py-2.5 text-xs text-white font-bold focus:outline-none"
                    >
                      <option value="Goleiro">Goleiro</option>
                      <option value="Defensor">Defensor / Zagueiro / Lateral</option>
                      <option value="Meio-Campo">Meio-Campo / Volante / Meia</option>
                      <option value="Atacante">Atacante / Ponta / Centroavante</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      Pé Preferido *
                    </label>
                    <select
                      value={formData.preferredFoot}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          preferredFoot: e.target.value as AthleteApplication['preferredFoot'],
                        })
                      }
                      className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl px-3 py-2.5 text-xs text-white font-bold focus:outline-none"
                    >
                      <option value="Destro">Destro</option>
                      <option value="Canhoto">Canhoto</option>
                      <option value="Ambidestro">Ambidestro</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      Nº Camisa Preferido
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="99"
                      placeholder="Ex: 10"
                      value={formData.preferredNumber}
                      onChange={(e) =>
                        setFormData({ ...formData, preferredNumber: Number(e.target.value) })
                      }
                      className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl px-3.5 py-2.5 text-xs text-white font-bold focus:outline-none"
                    />
                  </div>
                </div>

                {/* Upload Foto */}
                <div>
                  <ImageUploadField
                    label="Foto do Atleta (Opcional - pode tirar ou anexar do celular)"
                    value={formData.photoUrl}
                    onChange={(url) => setFormData({ ...formData, photoUrl: url })}
                    placeholder="https://... ou anexe foto sua jogando / de perfil"
                    aspectRatio="square"
                  />
                </div>

                {/* Experiência / Histórico */}
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Histórico no Futebol & Resumo Esportivo
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Conte sobre seus clubes anteriores, campeonatos que já jogou, suas principais qualidades em campo e disponibilidade para jogos aos fins de semana..."
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none leading-relaxed resize-none"
                  />
                </div>
              </div>

              {/* Termo de Compromisso */}
              <div className="pt-2">
                <label className="flex items-start gap-2.5 cursor-pointer bg-slate-950/70 p-3 rounded-xl border border-slate-800 hover:border-slate-700">
                  <input
                    type="checkbox"
                    required
                    checked={formData.agreedTerms}
                    onChange={(e) => setFormData({ ...formData, agreedTerms: e.target.checked })}
                    className="mt-0.5 h-4 w-4 rounded border-slate-700 bg-slate-900 text-amber-500 focus:ring-amber-400"
                  />
                  <span className="text-[11px] text-slate-300 leading-snug">
                    Declaro estar em perfeitas condições de saúde para a prática esportiva e
                    comprometo-me a honrar os valores de amizade, respeito e lealdade da camisa do{' '}
                    <strong className="text-amber-400">Old Boys FC</strong>.
                  </span>
                </label>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 px-6 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-sm uppercase tracking-wider rounded-xl transition-all shadow-lg shadow-amber-500/20 active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    'Enviando Cadastro...'
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Enviar Minha Ficha de Atleta para Avaliação
                    </>
                  )}
                </button>
              </div>
            </form>
          ) : (
            /* Success Feedback View */
            <div className="py-8 px-4 text-center space-y-5 animate-fadeIn">
              <div className="w-16 h-16 bg-green-500/10 border-2 border-green-500/30 rounded-full flex items-center justify-center mx-auto text-green-400 shadow-lg shadow-green-500/10">
                <CheckCircle className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <span className="text-xs uppercase tracking-widest text-green-400 font-bold bg-green-500/10 px-3 py-1 rounded-full border border-green-500/20">
                  Inscrição Recebida com Sucesso!
                </span>
                <h4 className="text-2xl font-black text-white font-serif">
                  BEM-VINDO À FAMÍLIA OLDBOYS, {submittedApp.nickname?.toUpperCase()}!
                </h4>
                <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
                  Sua ficha de atleta já está disponível no painel de administração da comissão
                  técnica. Você receberá o retorno oficial da diretoria pelo WhatsApp{' '}
                  <strong className="text-amber-400">{submittedApp.phone}</strong>.
                </p>
              </div>

              {/* Protocol Details Card */}
              <div className="max-w-md mx-auto bg-slate-950 p-4 rounded-2xl border border-slate-800 text-left text-xs space-y-2.5">
                <div className="flex justify-between border-b border-slate-800/80 pb-2">
                  <span className="text-slate-400">Protocolo:</span>
                  <span className="font-mono text-amber-400 font-bold">{submittedApp.id}</span>
                </div>
                <div className="flex justify-between border-b border-slate-800/80 pb-2">
                  <span className="text-slate-400">Atleta:</span>
                  <span className="text-white font-bold">{submittedApp.fullName}</span>
                </div>
                <div className="flex justify-between border-b border-slate-800/80 pb-2">
                  <span className="text-slate-400">Posição Solicitada:</span>
                  <span className="text-amber-300 font-bold">{submittedApp.position}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Status Atual:</span>
                  <span className="text-amber-400 font-black bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                    AGUARDANDO AVALIAÇÃO DO ADM
                  </span>
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={handleReset}
                  className="px-6 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl transition-colors cursor-pointer"
                >
                  Fechar Janela
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
