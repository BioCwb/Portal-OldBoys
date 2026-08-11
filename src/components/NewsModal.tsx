import React, { useState } from 'react';
import { X, Calendar, User, Clock, Share2, Check, MessageSquare, Send } from 'lucide-react';
import { NewsArticle } from '../types';

interface NewsModalProps {
  article: NewsArticle | null;
  onClose: () => void;
}

export const NewsModal: React.FC<NewsModalProps> = ({ article, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [comments, setComments] = useState<string[]>([
    'Excelente vitória do nosso Oldboys! Rumo ao título!',
    'Parabéns à comissão técnica e ao artilheiro Canhota!',
  ]);
  const [newComment, setNewComment] = useState('');

  if (!article) return null;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setComments([...comments, newComment.trim()]);
    setNewComment('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-3xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col text-slate-100">
        {/* Header */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden shrink-0">
          <img
            src={article.imageUrl}
            alt={article.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-slate-950/80 hover:bg-slate-950 text-slate-300 hover:text-white p-2.5 rounded-full border border-slate-700 transition-colors z-10"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Category Badge & Meta */}
          <div className="absolute bottom-4 left-6 right-6 space-y-2">
            <span className="inline-block bg-amber-500 text-slate-950 text-xs font-black px-3 py-1 rounded-md uppercase tracking-wider">
              {article.category}
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-white leading-tight font-serif">
              {article.title}
            </h2>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-slate-300 text-sm sm:text-base leading-relaxed">
          {/* Metadata bar */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-400 pb-4 border-b border-slate-800">
            <span className="flex items-center gap-1.5 text-amber-400">
              <Calendar className="w-4 h-4" />
              {article.date}
            </span>
            <span className="flex items-center gap-1.5">
              <User className="w-4 h-4 text-amber-400" />
              {article.author}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-amber-400" />
              {article.readTime}
            </span>
          </div>

          {/* Article Text Paragraphs */}
          <div className="space-y-4 font-normal text-slate-200">
            {article.content.split('\n\n').map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Share Section */}
          <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Share2 className="w-4 h-4 text-amber-400" /> Compartilhar Notícia
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyLink}
                className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-700 transition-colors"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
                <span>{copied ? 'Link Copiado!' : 'Copiar Link'}</span>
              </button>
            </div>
          </div>

          {/* Comments Section */}
          <div className="pt-6 border-t border-slate-800 space-y-4">
            <h4 className="text-base font-bold text-white flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-amber-400" /> Comentários da Torcida ({comments.length})
            </h4>

            {/* List */}
            <div className="space-y-2.5">
              {comments.map((c, i) => (
                <div key={i} className="bg-slate-950 p-3.5 rounded-xl border border-slate-800/80 text-xs text-slate-300">
                  <span className="font-bold text-amber-400 block mb-1">Torcedor Sócio #{i + 1}</span>
                  <p>{c}</p>
                </div>
              ))}
            </div>

            {/* Add Comment Form */}
            <form onSubmit={handleAddComment} className="flex gap-2 pt-2">
              <input
                type="text"
                placeholder="Escreva seu comentário torcedor..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
              />
              <button
                type="submit"
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>Enviar</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
