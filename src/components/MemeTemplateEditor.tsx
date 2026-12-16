import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Download,
  Copy,
  Check,
  Plus,
  Trash2,
  RotateCcw,
  LayoutGrid,
  Upload,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Move,
  Type,
  Sparkles,
  CopyPlus,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';
import {
  ORIGINAL_MEME_TEMPLATES,
  MemeTemplate,
  getFeaturedOriginalTemplates,
} from '../services/originalTemplates';
import {
  TemplateTextBox,
  RenderedBoxBounds,
  createDefaultBoxesForTemplate,
  createExtraTextBox,
  renderEditableTemplate,
  hitTestTextBox,
  exportEditedTemplateImage,
  copyEditedTemplateToClipboard,
} from '../services/templateEditorRenderer';
import { preloadImage } from '../services/canvasRenderer';
import { formatBytes } from '../services/gifExporter';
import { MemeTemplatesModal } from './MemeTemplatesModal';

interface MemeTemplateEditorProps {
  onExportSuccess?: (result: {
    blob: Blob;
    filename: string;
    sizeBytes: number;
    format: 'png' | 'gif' | 'webm';
  }) => void;
  externalModalOpen?: boolean;
  onExternalModalClose?: () => void;
  externalTemplateId?: string | null;
  onExternalTemplateConsumed?: () => void;
}

const FONT_OPTIONS = [
  { id: "'Anton', 'Impact', sans-serif", label: 'Impact / Anton (Classic)' },
  { id: "'Inter', Arial, sans-serif", label: 'Inter Bold (Clean Panel)' },
  { id: "'Bungee', sans-serif", label: 'Bungee (Comic Block)' },
  { id: "'Rubik Mono One', monospace", label: 'Rubik Mono (Retro)' },
];

const COLOR_SWATCHES = ['#FFFFFF', '#111827', '#FACC15', '#EF4444', '#38BDF8', '#4ADE80'];

export const MemeTemplateEditor: React.FC<MemeTemplateEditorProps> = ({
  onExportSuccess,
  externalModalOpen = false,
  onExternalModalClose,
  externalTemplateId = null,
  onExternalTemplateConsumed,
}) => {
  const featuredTemplates = getFeaturedOriginalTemplates();
  const [activeTemplate, setActiveTemplate] = useState<MemeTemplate>(ORIGINAL_MEME_TEMPLATES[0]);
  const [boxes, setBoxes] = useState<TemplateTextBox[]>(() =>
    createDefaultBoxesForTemplate(ORIGINAL_MEME_TEMPLATES[0])
  );
  const [selectedBoxId, setSelectedBoxId] = useState<string | null>('box-1');
  const [isGalleryOpen, setIsGalleryOpen] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isHoveringBox, setIsHoveringBox] = useState<boolean>(false);
  const [isFileDragOver, setIsFileDragOver] = useState<boolean>(false);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [toast, setToast] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const boundsRef = useRef<RenderedBoxBounds[]>([]);
  const dragStateRef = useRef<{
    boxId: string;
    offsetX: number;
    offsetY: number;
  } | null>(null);
  const uploadInputRef = useRef<HTMLInputElement | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  useEffect(() => {
    if (externalModalOpen) {
      setIsGalleryOpen(true);
    }
  }, [externalModalOpen]);

  const closeGallery = () => {
    setIsGalleryOpen(false);
    onExternalModalClose?.();
  };

  const handleSelectTemplate = useCallback(
    (tpl: MemeTemplate, keepText = false) => {
      preloadImage(tpl.url);
      setActiveTemplate(tpl);
      const nextBoxes = createDefaultBoxesForTemplate(tpl);
      if (keepText) {
        setBoxes((prev) =>
          nextBoxes.map((b, i) => (prev[i]?.text ? { ...b, text: prev[i].text } : b))
        );
      } else {
        setBoxes(nextBoxes);
      }
      setSelectedBoxId(nextBoxes[0]?.id || null);
    },
    []
  );

  // Allow selecting a template from the bottom SEO/directory index
  useEffect(() => {
    if (!externalTemplateId) return;
    const found = ORIGINAL_MEME_TEMPLATES.find((t) => t.id === externalTemplateId);
    if (found) {
      handleSelectTemplate(found, false);
    }
    onExternalTemplateConsumed?.();
  }, [externalTemplateId, handleSelectTemplate, onExternalTemplateConsumed]);

  // Load any local user-uploaded image file 100% locally in-browser (zero server upload)
  const loadLocalBlankFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith('image/')) {
        showToast('Please select a valid image file (PNG, JPG, WebP, GIF)');
        return;
      }
      const reader = new FileReader();
      reader.onload = (ev) => {
        const dataUrl = ev.target?.result as string;
        const customTpl: MemeTemplate = {
          id: `custom-${Date.now()}`,
          name: file.name.replace(/\.[^.]+$/, '') || 'Custom Blank Template',
          subtitle: 'Uploaded locally in your browser',
          url: dataUrl,
          width: 800,
          height: 800,
          boxCount: 2,
          category: 'popular',
          tags: ['custom'],
          suggestedTop: 'TOP TEXT',
          suggestedBottom: 'BOTTOM TEXT',
        };
        handleSelectTemplate(customTpl, false);
        showToast('Blank template loaded locally (never uploaded to any server)!');
      };
      reader.readAsDataURL(file);
    },
    [handleSelectTemplate]
  );

  const handleCustomTemplateUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      loadLocalBlankFile(file);
    }
    e.target.value = '';
  };

  // Drag-and-drop file handlers for dropping blank templates straight onto the canvas
  const handleFileDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFileDragOver(true);
  };

  const handleFileDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFileDragOver(false);
  };

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFileDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      loadLocalBlankFile(file);
    }
  };

  // Render canvas whenever template, boxes, or selection changes
  const redraw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    boundsRef.current = renderEditableTemplate(
      canvas,
      activeTemplate.url,
      activeTemplate.width,
      activeTemplate.height,
      boxes,
      selectedBoxId,
      true
    );
  }, [activeTemplate, boxes, selectedBoxId]);

  useEffect(() => {
    redraw();
  }, [redraw]);

  useEffect(() => {
    let cancelled = false;
    preloadImage(activeTemplate.url).then((img) => {
      if (!cancelled && img) {
        redraw();
      }
    });
    return () => {
      cancelled = true;
    };
  }, [activeTemplate.url, redraw]);

  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const pt = getCanvasPoint(e);
    const hitId = hitTestTextBox(pt.x, pt.y, boundsRef.current);
    if (hitId) {
      const box = boxes.find((b) => b.id === hitId);
      const canvas = canvasRef.current;
      if (box && canvas) {
        setSelectedBoxId(hitId);
        setIsDragging(true);
        dragStateRef.current = {
          boxId: hitId,
          offsetX: pt.x - box.x * canvas.width,
          offsetY: pt.y - box.y * canvas.height,
        };
        e.currentTarget.setPointerCapture(e.pointerId);
      }
    } else {
      setSelectedBoxId(null);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const pt = getCanvasPoint(e);

    if (dragStateRef.current) {
      const { boxId, offsetX, offsetY } = dragStateRef.current;
      const nx = Math.min(0.96, Math.max(0.04, (pt.x - offsetX) / canvas.width));
      const ny = Math.min(0.96, Math.max(0.04, (pt.y - offsetY) / canvas.height));
      setBoxes((prev) =>
        prev.map((b) => (b.id === boxId ? { ...b, x: nx, y: ny } : b))
      );
      return;
    }

    const hitId = hitTestTextBox(pt.x, pt.y, boundsRef.current);
    setIsHoveringBox(Boolean(hitId));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (dragStateRef.current) {
      dragStateRef.current = null;
      setIsDragging(false);
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    }
  };

  const updateBox = <K extends keyof TemplateTextBox>(
    id: string,
    key: K,
    value: TemplateTextBox[K]
  ) => {
    setBoxes((prev) => prev.map((b) => (b.id === id ? { ...b, [key]: value } : b)));
  };

  const handleAddBox = () => {
    const newBox = createExtraTextBox(boxes.length);
    setBoxes((prev) => [...prev, newBox]);
    setSelectedBoxId(newBox.id);
  };

  const handleDuplicateBox = (id: string) => {
    const src = boxes.find((b) => b.id === id);
    if (!src) return;
    const copy: TemplateTextBox = {
      ...src,
      id: `box-${Date.now()}`,
      x: Math.min(0.92, src.x + 0.04),
      y: Math.min(0.92, src.y + 0.06),
    };
    setBoxes((prev) => [...prev, copy]);
    setSelectedBoxId(copy.id);
  };

  const handleDeleteBox = (id: string) => {
    setBoxes((prev) => {
      const remaining = prev.filter((b) => b.id !== id);
      if (selectedBoxId === id) {
        setSelectedBoxId(remaining[0]?.id || null);
      }
      return remaining;
    });
  };

  const handleResetLayout = () => {
    const defaults = createDefaultBoxesForTemplate(activeTemplate);
    setBoxes(defaults);
    setSelectedBoxId(defaults[0]?.id || null);
    showToast('Reset text boxes to default template layout');
  };

  const handleExport = async (format: 'png' | 'jpeg') => {
    if (isExporting) return;
    try {
      setIsExporting(true);
      const res = await exportEditedTemplateImage(
        activeTemplate.url,
        activeTemplate.name,
        activeTemplate.width,
        activeTemplate.height,
        boxes,
        format
      );
      if (format === 'png') {
        onExportSuccess?.({
          blob: res.blob,
          filename: res.filename,
          sizeBytes: res.sizeBytes,
          format: 'png',
        });
      }
      showToast(`Downloaded ${res.filename} (${formatBytes(res.sizeBytes)})`);
    } catch (err) {
      console.error('Failed to export meme template:', err);
      showToast('Export failed — please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleCopyImage = async () => {
    try {
      await copyEditedTemplateToClipboard(
        activeTemplate.url,
        activeTemplate.width,
        activeTemplate.height,
        boxes
      );
      showToast('Edited meme copied to clipboard!');
    } catch (err) {
      console.warn('Clipboard copy failed:', err);
      showToast('Clipboard blocked — use Download PNG instead.');
    }
  };

  const selectedBox = boxes.find((b) => b.id === selectedBoxId) || boxes[0] || null;
  const remainingCount = Math.max(0, ORIGINAL_MEME_TEMPLATES.length - featuredTemplates.length);

  return (
    <div className="w-full flex flex-col gap-5">
      {/* 1. TOP ORIGINAL POPULAR MEME TEMPLATES QUICK-PICK BAR */}
      <div className="w-full flex flex-col gap-2.5 p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-amber-50 via-white to-emerald-50 dark:from-amber-950/50 dark:via-slate-900/95 dark:to-emerald-950/35 border-2 border-amber-300 dark:border-amber-500/40 shadow-md dark:shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-amber-200 dark:border-amber-500/20 pb-2.5">
          <div className="flex items-center gap-2.5">
            <span className="text-xl">🎨</span>
            <div>
              <h2 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white tracking-wide flex items-center gap-2 flex-wrap">
                <span>POPULAR MEME TEMPLATE EDITOR</span>
                <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-500/40 font-extrabold">
                  <ShieldCheck className="w-3 h-3" />
                  <span>100% ORIGINAL • COPYRIGHT-FREE</span>
                </span>
              </h2>
              <p className="text-[11px] text-slate-600 dark:text-slate-300">
                Edit our {ORIGINAL_MEME_TEMPLATES.length} original illustrated meme templates or drag &amp; drop your own blank template locally in-browser!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 flex-wrap">
            <input
              ref={uploadInputRef}
              type="file"
              accept="image/*"
              onChange={handleCustomTemplateUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => uploadInputRef.current?.click()}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-amber-50 dark:bg-slate-800 dark:hover:bg-slate-700 text-amber-900 dark:text-amber-200 text-xs font-bold border border-amber-300 dark:border-amber-500/40 transition-all cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              <span>Upload Your Own Template</span>
            </button>
            <button
              type="button"
              onClick={() => setIsGalleryOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 text-xs font-extrabold shadow-md transition-all active:scale-95 cursor-pointer"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Browse All {ORIGINAL_MEME_TEMPLATES.length} Originals</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Horizontal Featured Original Template Thumbnails */}
        <div className="flex items-stretch gap-2.5 overflow-x-auto pb-1">
          {featuredTemplates.map((tpl) => {
            const isSelected = activeTemplate.id === tpl.id;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => handleSelectTemplate(tpl, false)}
                className={`group flex flex-col w-24 sm:w-28 shrink-0 rounded-xl overflow-hidden border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-amber-100 dark:bg-amber-950/60 border-amber-500 dark:border-amber-400 ring-2 ring-amber-400/50 scale-[1.03] shadow-lg'
                    : 'bg-slate-50 dark:bg-slate-900/90 border-slate-200 dark:border-slate-700/80 hover:border-amber-500 dark:hover:border-amber-400/80 hover:bg-amber-50 dark:hover:bg-slate-800'
                }`}
                title={tpl.name}
              >
                <div className="w-full h-16 sm:h-20 bg-slate-100 dark:bg-slate-950 flex items-center justify-center overflow-hidden p-1">
                  <img
                    src={tpl.url}
                    alt={tpl.name}
                    className="w-full h-full object-contain rounded group-hover:scale-105 transition-transform"
                  />
                </div>
                <span className="px-1.5 py-1 text-[10px] font-bold text-slate-800 dark:text-slate-200 group-hover:text-amber-700 dark:group-hover:text-amber-300 truncate w-full text-center border-t border-slate-200 dark:border-slate-800">
                  {tpl.name}
                </span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setIsGalleryOpen(true)}
            className="flex flex-col items-center justify-center w-24 sm:w-28 shrink-0 rounded-xl border border-dashed border-amber-400 dark:border-amber-500/50 bg-amber-50 dark:bg-amber-950/20 hover:bg-amber-100 dark:hover:bg-amber-950/40 text-amber-800 dark:text-amber-300 hover:text-amber-950 dark:hover:text-amber-200 p-2 text-center transition-all cursor-pointer gap-1"
          >
            <LayoutGrid className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            <span className="text-[11px] font-extrabold leading-tight">+{remainingCount} More</span>
            <span className="text-[9px] text-amber-700 dark:text-amber-400/80">All Originals</span>
          </button>
        </div>
      </div>

      {/* 2. MAIN TWO-COLUMN INTERACTIVE TEMPLATE EDITOR */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: LIVE DRAGGABLE CANVAS + DRAG-DROP UPLOAD + EXPORT */}
        <div className="lg:col-span-6 flex flex-col items-center gap-3.5 w-full">
          <div
            onDragOver={handleFileDragOver}
            onDragLeave={handleFileDragLeave}
            onDrop={handleFileDrop}
            className={`relative w-full rounded-2xl overflow-hidden bg-slate-950 border-2 shadow-2xl p-2.5 flex flex-col items-center transition-colors ${
              isFileDragOver
                ? 'border-emerald-400 bg-emerald-950/20 shadow-emerald-950/40'
                : 'border-slate-700/80 shadow-amber-950/20'
            }`}
          >
            {/* Top Interactive Hint Bar */}
            <div className="w-full flex items-center justify-between gap-2 px-2 pb-2 text-[11px] text-slate-300">
              <span className="font-extrabold text-amber-300 truncate">
                {activeTemplate.name}
              </span>
              <span className="flex items-center gap-1 text-slate-400 shrink-0">
                <Move className="w-3 h-3 text-amber-400" />
                <span>Drag text or drop blank image</span>
              </span>
            </div>

            {/* Interactive Canvas */}
            <canvas
              ref={canvasRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              style={{ touchAction: 'none' }}
              className={`max-w-full max-h-[580px] w-auto h-auto rounded-xl shadow-inner select-none ${
                isDragging ? 'cursor-grabbing' : isHoveringBox ? 'cursor-grab' : 'cursor-default'
              }`}
            />

            {/* Drag-and-Drop Overlay */}
            {isFileDragOver && (
              <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-sm flex flex-col items-center justify-center gap-2 z-30 pointer-events-none border-2 border-dashed border-emerald-400 rounded-2xl">
                <Upload className="w-10 h-10 text-emerald-400 animate-bounce" />
                <span className="text-sm font-extrabold text-emerald-300">
                  Drop your blank template image here!
                </span>
                <span className="text-xs text-slate-400">
                  Processed 100% locally in your browser
                </span>
              </div>
            )}

            {/* Notification Toast */}
            {toast && (
              <div className="absolute bottom-5 inset-x-5 mx-auto max-w-sm bg-emerald-900/95 border border-emerald-500/70 text-emerald-200 text-xs font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-xl backdrop-blur-md animate-fade-in z-20">
                <Check className="w-4 h-4 text-emerald-300 shrink-0" />
                <span className="truncate">{toast}</span>
              </div>
            )}
          </div>

          {/* Primary Export Buttons */}
          <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <button
              type="button"
              onClick={() => handleExport('png')}
              disabled={isExporting}
              className="col-span-2 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-pink-500 hover:from-amber-400 hover:via-orange-400 hover:to-pink-400 text-slate-950 font-extrabold text-sm shadow-lg transition-all active:scale-95 cursor-pointer disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              <span>Download PNG</span>
            </button>

            <button
              type="button"
              onClick={() => handleExport('jpeg')}
              disabled={isExporting}
              className="flex items-center justify-center gap-1.5 px-3 py-3 rounded-xl bg-white hover:bg-slate-50 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 font-bold text-xs border border-slate-300 dark:border-slate-700 shadow-sm dark:shadow-none transition-all active:scale-95 cursor-pointer disabled:opacity-50"
            >
              <Download className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              <span>JPG</span>
            </button>

            <button
              type="button"
              onClick={handleCopyImage}
              className="flex items-center justify-center gap-1.5 px-3 py-3 rounded-xl bg-white hover:bg-slate-50 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 font-bold text-xs border border-slate-300 dark:border-slate-700 shadow-sm dark:shadow-none transition-all active:scale-95 cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Copy</span>
            </button>
          </div>

          {/* Local Upload Dropzone Strip & Reset */}
          <div className="w-full flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 shadow-sm dark:shadow-none">
            <button
              type="button"
              onClick={() => uploadInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-300 hover:text-amber-700 dark:hover:text-amber-300 font-semibold cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              <span>Have your own image? Click or drop it onto the canvas (100% local)</span>
            </button>
            <button
              type="button"
              onClick={handleResetLayout}
              className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-400 hover:text-amber-900 dark:hover:text-amber-300 font-semibold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Layout</span>
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: MULTI-BOX TEXT EDITOR & STYLE CONTROLS */}
        <div className="lg:col-span-6 flex flex-col gap-4 p-5 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 backdrop-blur-md shadow-md dark:shadow-xl">
          {/* Panel Header */}
          <div className="flex items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-700/60 pb-3">
            <div className="flex items-center gap-2">
              <Type className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm tracking-wide">
                Edit Meme Text Boxes ({boxes.length})
              </h3>
            </div>

            <button
              type="button"
              onClick={handleAddBox}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold shadow transition-all active:scale-95 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Text Box</span>
            </button>
          </div>

          {/* List of Editable Text Boxes */}
          <div className="flex flex-col gap-2.5 max-h-[260px] overflow-y-auto pr-1">
            {boxes.map((box, index) => {
              const isSelected = selectedBox?.id === box.id;
              return (
                <div
                  key={box.id}
                  onClick={() => setSelectedBoxId(box.id)}
                  className={`flex flex-col gap-1.5 p-2.5 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-amber-50 dark:bg-amber-950/30 border-amber-500 dark:border-amber-400 ring-1 ring-amber-400/40'
                      : 'bg-slate-50 dark:bg-slate-900/75 border-slate-200 dark:border-slate-700/70 hover:border-slate-400 dark:hover:border-slate-500'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                      Text #{index + 1} {isSelected && '• Selected'}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDuplicateBox(box.id);
                        }}
                        title="Duplicate text box"
                        className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                      >
                        <CopyPlus className="w-3.5 h-3.5" />
                      </button>
                      {boxes.length > 1 && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteBox(box.id);
                          }}
                          title="Delete text box"
                          className="p-1 rounded hover:bg-red-100 dark:hover:bg-red-950 text-slate-500 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    value={box.text}
                    onFocus={() => setSelectedBoxId(box.id)}
                    onChange={(e) => updateBox(box.id, 'text', e.target.value)}
                    placeholder={`Enter Text #${index + 1}...`}
                    className="w-full px-3 py-2 text-xs sm:text-sm font-bold bg-white dark:bg-slate-950 text-slate-900 dark:text-white rounded-lg border border-slate-300 dark:border-slate-700 focus:border-amber-500 dark:focus:border-amber-400 outline-none resize-none placeholder-slate-400 dark:placeholder-slate-500"
                  />
                </div>
              );
            })}
          </div>

          {/* Selected Box Styling Controls */}
          {selectedBox && (
            <div className="flex flex-col gap-3.5 pt-3 border-t border-slate-200 dark:border-slate-700/70">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                  <span>Style for Selected Box</span>
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => updateBox(selectedBox.id, 'uppercase', !selectedBox.uppercase)}
                    className={`px-2 py-1 rounded text-[11px] font-bold cursor-pointer ${
                      selectedBox.uppercase
                        ? 'bg-amber-500 text-slate-950'
                        : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-transparent'
                    }`}
                  >
                    ALL CAPS
                  </button>
                  <button
                    type="button"
                    onClick={() => updateBox(selectedBox.id, 'shadow', !selectedBox.shadow)}
                    className={`px-2 py-1 rounded text-[11px] font-bold cursor-pointer ${
                      selectedBox.shadow
                        ? 'bg-purple-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-transparent'
                    }`}
                  >
                    Shadow
                  </button>
                </div>
              </div>

              {/* Font & Alignment Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                  <label className="text-[11px] font-bold uppercase text-slate-600 dark:text-slate-400">Font Family</label>
                  <select
                    value={selectedBox.fontFamily}
                    onChange={(e) => updateBox(selectedBox.id, 'fontFamily', e.target.value)}
                    className="px-2.5 py-1.5 text-xs bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white rounded-lg border border-slate-300 dark:border-slate-700 outline-none"
                  >
                    {FONT_OPTIONS.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[11px] font-bold uppercase text-slate-600 dark:text-slate-400">Text Align</label>
                  <div className="grid grid-cols-3 gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-lg border border-slate-300 dark:border-slate-700">
                    {(
                      [
                        { id: 'left', icon: AlignLeft },
                        { id: 'center', icon: AlignCenter },
                        { id: 'right', icon: AlignRight },
                      ] as const
                    ).map(({ id, icon: Icon }) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => updateBox(selectedBox.id, 'align', id)}
                        className={`flex items-center justify-center py-1 rounded cursor-pointer ${
                          selectedBox.align === id
                            ? 'bg-amber-500 text-slate-950'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Colors Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold uppercase text-slate-600 dark:text-slate-400">Text Color</label>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <input
                      type="color"
                      value={selectedBox.color}
                      onChange={(e) => updateBox(selectedBox.id, 'color', e.target.value)}
                      className="w-7 h-7 rounded border border-slate-300 dark:border-slate-600 bg-transparent cursor-pointer"
                    />
                    {COLOR_SWATCHES.map((hex) => (
                      <button
                        key={hex}
                        type="button"
                        onClick={() => updateBox(selectedBox.id, 'color', hex)}
                        style={{ backgroundColor: hex }}
                        className={`w-6 h-6 rounded-full border-2 cursor-pointer transition-transform hover:scale-110 ${
                          selectedBox.color.toLowerCase() === hex.toLowerCase()
                            ? 'border-amber-500 dark:border-amber-400 scale-110'
                            : 'border-slate-300 dark:border-slate-600'
                        }`}
                        title={hex}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold uppercase text-slate-600 dark:text-slate-400">
                    Outline Color &amp; Width ({selectedBox.strokeWidth}px)
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={selectedBox.strokeColor}
                      onChange={(e) => updateBox(selectedBox.id, 'strokeColor', e.target.value)}
                      className="w-7 h-7 rounded border border-slate-300 dark:border-slate-600 bg-transparent cursor-pointer shrink-0"
                    />
                    <input
                      type="range"
                      min={0}
                      max={10}
                      step={1}
                      value={selectedBox.strokeWidth}
                      onChange={(e) => updateBox(selectedBox.id, 'strokeWidth', Number(e.target.value))}
                      className="flex-1 h-2 bg-slate-200 dark:bg-slate-900 rounded-lg appearance-none cursor-pointer accent-amber-500"
                    />
                  </div>
                </div>
              </div>

              {/* Size, Width, Rotation Sliders */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between text-[11px] font-bold uppercase text-slate-600 dark:text-slate-400">
                    <span>Font Size</span>
                    <span>{selectedBox.fontSize}px</span>
                  </div>
                  <input
                    type="range"
                    min={16}
                    max={92}
                    step={2}
                    value={selectedBox.fontSize}
                    onChange={(e) => updateBox(selectedBox.id, 'fontSize', Number(e.target.value))}
                    className="h-2 bg-slate-200 dark:bg-slate-900 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <div className="flex justify-between text-[11px] font-bold uppercase text-slate-600 dark:text-slate-400">
                    <span>Box Width</span>
                    <span>{Math.round(selectedBox.width * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min={0.2}
                    max={0.96}
                    step={0.02}
                    value={selectedBox.width}
                    onChange={(e) => updateBox(selectedBox.id, 'width', Number(e.target.value))}
                    className="h-2 bg-slate-200 dark:bg-slate-900 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <div className="flex justify-between text-[11px] font-bold uppercase text-slate-600 dark:text-slate-400">
                    <span>Rotate</span>
                    <span>{selectedBox.rotation}°</span>
                  </div>
                  <input
                    type="range"
                    min={-45}
                    max={45}
                    step={1}
                    value={selectedBox.rotation}
                    onChange={(e) => updateBox(selectedBox.id, 'rotation', Number(e.target.value))}
                    className="h-2 bg-slate-200 dark:bg-slate-900 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  />
                </div>
              </div>

              {/* Background Pill Options */}
              <div className="flex items-center justify-between gap-2 flex-wrap pt-1">
                <span className="text-[11px] font-bold uppercase text-slate-600 dark:text-slate-400">Text Backdrop:</span>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {(
                    [
                      { id: 'none', label: 'Transparent' },
                      { id: '#ffffff', label: 'White Box' },
                      { id: '#000000', label: 'Black Box' },
                      { id: 'rgba(0,0,0,0.65)', label: 'Dark Pill' },
                    ] as const
                  ).map((bg) => (
                    <button
                      key={bg.id}
                      type="button"
                      onClick={() => updateBox(selectedBox.id, 'bgColor', bg.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-colors ${
                        selectedBox.bgColor === bg.id
                          ? 'bg-amber-500 text-slate-950'
                          : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-transparent'
                      }`}
                    >
                      {bg.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Full Searchable Original Meme Templates Gallery Modal */}
      <MemeTemplatesModal
        isOpen={isGalleryOpen}
        onClose={closeGallery}
        onSelectTemplate={(tpl, applySamples) => handleSelectTemplate(tpl, !applySamples)}
        onUploadOwnClick={() => uploadInputRef.current?.click()}
        currentTemplateId={activeTemplate.id}
      />
    </div>
  );
};
