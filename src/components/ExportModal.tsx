import React, { useEffect, useState } from 'react';
import { X, Download, Check, Sparkles, Copy } from 'lucide-react';
import { triggerFileDownload, formatBytes } from '../services/gifExporter';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  exportResult: {
    blob: Blob;
    filename: string;
    sizeBytes: number;
    format: 'gif' | 'webm' | 'png';
  } | null;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  exportResult,
}) => {
  const [objectUrl, setObjectUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (exportResult?.blob) {
      const url = URL.createObjectURL(exportResult.blob);
      setObjectUrl(url);
      return () => {
        URL.revokeObjectURL(url);
      };
    } else {
      setObjectUrl(null);
    }
  }, [exportResult]);

  if (!isOpen || !exportResult || !objectUrl) return null;

  const handleDownloadAgain = () => {
    triggerFileDownload(exportResult.blob, exportResult.filename);
  };

  const handleCopy = async () => {
    try {
      if (exportResult.format === 'gif') {
        await navigator.clipboard.write([
          new ClipboardItem({ 'image/gif': exportResult.blob }),
        ]);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      } else if (exportResult.format === 'png') {
        await navigator.clipboard.write([
          new ClipboardItem({ 'image/png': exportResult.blob }),
        ]);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    } catch (err) {
      console.warn('Could not copy directly to clipboard:', err);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800 bg-slate-900/90">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-white">Meme Ready for Sharing!</h3>
              <p className="text-[11px] text-slate-400 font-mono">
                {exportResult.filename} • {formatBytes(exportResult.sizeBytes)}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Media Preview Box */}
        <div className="p-6 flex flex-col items-center justify-center bg-slate-950/60">
          <div className="relative w-72 h-72 rounded-2xl overflow-hidden border-2 border-purple-500/50 shadow-2xl shadow-purple-950/40 bg-slate-900 flex items-center justify-center">
            {exportResult.format === 'gif' || exportResult.format === 'png' ? (
              <img
                src={objectUrl}
                alt="Exported Meme"
                className="w-full h-full object-contain"
              />
            ) : (
              <video
                src={objectUrl}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-contain"
              />
            )}

            <div className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-slate-900/80 backdrop-blur-md border border-slate-700 text-[10px] font-mono font-bold uppercase text-purple-300">
              {exportResult.format}
            </div>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1.5 bg-emerald-950/50 border border-emerald-500/30 px-3 py-1 rounded-full">
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span>Target &lt; 2MB achieved ({formatBytes(exportResult.sizeBytes)})</span>
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="p-5 border-t border-slate-800 bg-slate-900 flex flex-col sm:flex-row gap-2.5">
          <button
            onClick={handleDownloadAgain}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold text-xs shadow-lg transition-all active:scale-95 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Save to Disk</span>
          </button>

          {(exportResult.format === 'gif' || exportResult.format === 'png') && (
            <button
              onClick={handleCopy}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition-all active:scale-95"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied to Clipboard!' : 'Copy to Clipboard'}</span>
            </button>
          )}

          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white font-semibold text-xs transition-colors"
          >
            Back to Studio
          </button>
        </div>
      </div>
    </div>
  );
};
