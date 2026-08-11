import React, { useState, useRef } from 'react';
import { Upload, Image as ImageIcon, Link as LinkIcon, Trash2, RefreshCw, Check } from 'lucide-react';

interface ImageUploadFieldProps {
  label?: string;
  value: string;
  onChange: (url: string) => void;
  placeholder?: string;
  aspectRatio?: 'video' | 'square';
}

export const ImageUploadField: React.FC<ImageUploadFieldProps> = ({
  label = 'Foto / Imagem',
  value,
  onChange,
  placeholder = 'https://... ou URL da imagem',
  aspectRatio = 'video',
}) => {
  const [mode, setMode] = useState<'upload' | 'url'>('upload');
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [optimizationInfo, setOptimizationInfo] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processAndCompressImage = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Por favor, selecione um arquivo de imagem válido (JPG, PNG, WEBP, etc).');
      return;
    }

    setIsProcessing(true);
    setErrorMsg(null);
    setOptimizationInfo(null);

    const originalSizeKb = Math.round(file.size / 1024);

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        try {
          const maxDim = 1024;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > maxDim) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            }
          } else {
            if (height > maxDim) {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }

          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            throw new Error('Canvas context undisponsible');
          }

          ctx.drawImage(img, 0, 0, width, height);

          // Attempt webp first, fallback to jpeg
          let dataUrl = canvas.toDataURL('image/webp', 0.82);
          if (!dataUrl.startsWith('data:image/webp')) {
            dataUrl = canvas.toDataURL('image/jpeg', 0.82);
          }

          const finalSizeKb = Math.round((dataUrl.length * 3) / 4 / 1024);
          setOptimizationInfo(
            `Otimizada (${width}x${height}px • ${originalSizeKb}KB → ${finalSizeKb}KB) prono para salvar no banco Firebase!`
          );
          onChange(dataUrl);
          setIsProcessing(false);
        } catch (err) {
          console.error('Erro ao processar imagem:', err);
          setErrorMsg('Erro ao comprimir imagem. Tente outro arquivo.');
          setIsProcessing(false);
        }
      };
      img.onerror = () => {
        setErrorMsg('Não foi possível ler o arquivo de imagem.');
        setIsProcessing(false);
      };
      if (typeof event.target?.result === 'string') {
        img.src = event.target.result;
      }
    };
    reader.onerror = () => {
      setErrorMsg('Erro ao abrir arquivo.');
      setIsProcessing(false);
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processAndCompressImage(file);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processAndCompressImage(file);
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
          {label}
        </label>

        <div className="flex items-center gap-1 bg-slate-950 p-0.5 rounded-lg border border-slate-800">
          <button
            type="button"
            onClick={() => setMode('upload')}
            className={`px-2.5 py-1 rounded text-[11px] font-bold flex items-center gap-1.5 transition-colors ${
              mode === 'upload'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Upload className="w-3 h-3" />
            <span>Carregar Foto</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('url')}
            className={`px-2.5 py-1 rounded text-[11px] font-bold flex items-center gap-1.5 transition-colors ${
              mode === 'url'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <LinkIcon className="w-3 h-3" />
            <span>URL externa</span>
          </button>
        </div>
      </div>

      {/* Current Preview Card if image is present */}
      {value && (
        <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-3 flex flex-col sm:flex-row items-center gap-4">
          <div
            className={`relative overflow-hidden rounded-xl bg-black shrink-0 border border-slate-800 ${
              aspectRatio === 'square' ? 'w-24 h-24' : 'w-36 h-20'
            }`}
          >
            <img
              src={value}
              alt="Pré-visualização"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="flex-1 min-w-0 space-y-1 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-1.5 text-emerald-400 text-xs font-bold">
              <Check className="w-3.5 h-3.5" />
              <span>Foto pronta para publicação</span>
            </div>
            {optimizationInfo && (
              <p className="text-[11px] text-slate-400 leading-tight">
                {optimizationInfo}
              </p>
            )}
            <div className="flex items-center justify-center sm:justify-start gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  if (fileInputRef.current) {
                    fileInputRef.current.click();
                  }
                  setMode('upload');
                }}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors"
              >
                <RefreshCw className="w-3 h-3 text-amber-400" />
                <span>Substituir</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onChange('');
                  setOptimizationInfo(null);
                }}
                className="bg-red-500/15 hover:bg-red-500/30 text-red-400 border border-red-500/30 px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 transition-colors"
              >
                <Trash2 className="w-3 h-3" />
                <span>Remover</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mode 1: UPLOAD FILE FROM DEVICE / DRAG & DROP */}
      {mode === 'upload' && (
        <div>
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-2xl p-5 text-center cursor-pointer transition-all ${
              isDragging
                ? 'border-amber-400 bg-amber-500/10'
                : 'border-slate-800 hover:border-slate-700 bg-slate-950/60'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-amber-400">
              <Upload className="w-5 h-5" />
            </div>
            <p className="text-xs font-bold text-slate-200">
              Clique para carregar uma foto ou arraste e solte aqui
            </p>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Suporta JPG, PNG, WEBP • Otimização automática para o banco Firebase
            </p>
            {isProcessing && (
              <p className="text-xs text-amber-400 font-bold mt-2 animate-pulse">
                Processando e otimizando imagem...
              </p>
            )}
          </div>
        </div>
      )}

      {/* Mode 2: EXTERNAL URL */}
      {mode === 'url' && (
        <div className="space-y-1.5">
          <div className="relative">
            <input
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder={placeholder}
              className="w-full bg-slate-950 border border-slate-800 focus:border-amber-400 rounded-xl px-3.5 py-2.5 text-xs text-white font-mono placeholder-slate-600 outline-none transition-colors"
            />
          </div>
          <p className="text-[11px] text-slate-400">
            Cole um link de imagem do Google, Unsplash ou outra fonte externa.
          </p>
        </div>
      )}

      {errorMsg && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-bold p-2.5 rounded-xl">
          {errorMsg}
        </div>
      )}
    </div>
  );
};
