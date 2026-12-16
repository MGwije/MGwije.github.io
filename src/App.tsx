import React, { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { Header } from './components/Header';
import { MemeTemplateEditor } from './components/MemeTemplateEditor';
import { FAQSection } from './components/FAQSection';
import { AdBanner } from './components/AdBanner';
import { MemeConfig, CharacterArchetype, SkeletonAction } from './types/meme';
import { DEFAULT_PRESETS } from './services/memePresets';
import { DEFAULT_SKELETON_CONFIG, DEFAULT_APPEARANCE } from './services/characterRenderer';
import { MemeGeneratorService } from './services/memeGenerator';
import { getSavedMemes, deleteMemeFromStorage, SavedMemeItem } from './services/historyStorage';
import { initAnalytics, trackPageView, trackEvent } from './services/analytics';
import { Film, Share2, LayoutGrid } from 'lucide-react';

// Lazy-loaded secondary workspaces & modals for fast Core Web Vitals
const PromptBar = lazy(() =>
  import('./components/PromptBar').then((m) => ({ default: m.PromptBar }))
);
const CanvasPreview = lazy(() =>
  import('./components/CanvasPreview').then((m) => ({ default: m.CanvasPreview }))
);
const ControlPanel = lazy(() =>
  import('./components/ControlPanel').then((m) => ({ default: m.ControlPanel }))
);
const MemePostStudio = lazy(() =>
  import('./components/MemePostStudio').then((m) => ({ default: m.MemePostStudio }))
);
const PresetGalleryModal = lazy(() =>
  import('./components/PresetGalleryModal').then((m) => ({ default: m.PresetGalleryModal }))
);
const PromptAssistantModal = lazy(() =>
  import('./components/PromptAssistantModal').then((m) => ({ default: m.PromptAssistantModal }))
);
const SavedMemesModal = lazy(() =>
  import('./components/SavedMemesModal').then((m) => ({ default: m.SavedMemesModal }))
);
const EmojiPickerModal = lazy(() =>
  import('./components/EmojiPickerModal').then((m) => ({ default: m.EmojiPickerModal }))
);
const ExportModal = lazy(() =>
  import('./components/ExportModal').then((m) => ({ default: m.ExportModal }))
);

// Dedicated Info & Policy Pages
const PrivacyPolicyPage = lazy(() =>
  import('./pages/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const AboutUsPage = lazy(() =>
  import('./pages/AboutUsPage').then((m) => ({ default: m.AboutUsPage }))
);
const ContactUsPage = lazy(() =>
  import('./pages/ContactUsPage').then((m) => ({ default: m.ContactUsPage }))
);
const TermsPage = lazy(() =>
  import('./pages/TermsPage').then((m) => ({ default: m.TermsPage }))
);
const DmcaPage = lazy(() =>
  import('./pages/DmcaPage').then((m) => ({ default: m.DmcaPage }))
);

const WorkspaceFallback = () => (
  <div className="w-full max-w-6xl mx-auto py-16 flex items-center justify-center text-xs text-slate-600 dark:text-slate-400">
    Loading...
  </div>
);

const BASE_PREFIX = (
  ((import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL || '/')
).replace(/\/+$/, '');

function normalizePath(rawPath: string): string {
  let stripped = rawPath;
  if (BASE_PREFIX && stripped.toLowerCase().startsWith(BASE_PREFIX.toLowerCase())) {
    stripped = stripped.slice(BASE_PREFIX.length) || '/';
  }
  const cleaned = stripped.replace(/\/+$/, '').toLowerCase();
  return cleaned || '/';
}

function withBasePath(route: string): string {
  const normalized = route === '/' ? '/' : `/${route.replace(/^\/+|\/+$/g, '')}`;
  if (!BASE_PREFIX) return normalized;
  return normalized === '/' ? `${BASE_PREFIX}/` : `${BASE_PREFIX}${normalized}`;
}

export const App: React.FC = () => {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    try {
      const saved = window.localStorage.getItem('memeloop_theme');
      if (saved === 'light') return false;
      if (saved === 'dark') return true;
    } catch {
      // Ignore storage errors
    }
    return true;
  });
  const [currentPath, setCurrentPath] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );
  const [studioMode, setStudioMode] = useState<'animated' | 'templates' | 'post'>('templates');
  const [currentConfig, setCurrentConfig] = useState<MemeConfig>(
    DEFAULT_PRESETS[0].config
  );
  const [isPresetsOpen, setIsPresetsOpen] = useState<boolean>(false);
  const [isTemplatesGalleryOpen, setIsTemplatesGalleryOpen] = useState<boolean>(false);
  const [pendingTemplateId, setPendingTemplateId] = useState<string | null>(null);
  const [isAssistantOpen, setIsAssistantOpen] = useState<boolean>(false);
  const [isSavedOpen, setIsSavedOpen] = useState<boolean>(false);
  const [isEmojiPickerOpen, setIsEmojiPickerOpen] = useState<boolean>(false);
  const [savedMemes, setSavedMemes] = useState<SavedMemeItem[]>([]);

  const [exportResult, setExportResult] = useState<{
    blob: Blob;
    filename: string;
    sizeBytes: number;
    format: 'gif' | 'webm' | 'png';
  } | null>(null);
  const [isExportModalOpen, setIsExportModalOpen] = useState<boolean>(false);

  // Sync with browser Back / Forward buttons
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = useCallback((path: string) => {
    const target = normalizePath(path);
    const fullUrlPath = withBasePath(target);
    if (typeof window !== 'undefined' && normalizePath(window.location.pathname) !== target) {
      window.history.pushState({}, '', fullUrlPath);
    }
    setCurrentPath(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Load saved creations from localStorage & initialize GA4 analytics on mount
  useEffect(() => {
    setSavedMemes(getSavedMemes());
    initAnalytics();
  }, []);

  // Keep document title descriptive & track SPA page views in Google Analytics 4
  useEffect(() => {
    let nextTitle =
      'MemeLoop Studio — Free Online Meme Maker, Template Editor & Animated GIF Generator (No Watermark)';
    if (currentPath === '/privacy-policy') {
      nextTitle = 'Privacy Policy — MemeLoop Studio';
    } else if (currentPath === '/about') {
      nextTitle = 'About Us — MemeLoop Studio';
    } else if (currentPath === '/contact') {
      nextTitle = 'Contact Us — MemeLoop Studio';
    } else if (currentPath === '/terms') {
      nextTitle = 'Terms of Service — MemeLoop Studio';
    } else if (currentPath === '/dmca') {
      nextTitle = 'DMCA & Copyright Notice — MemeLoop Studio';
    } else if (studioMode === 'animated') {
      nextTitle = 'Animated Meme GIF & Video Loop Maker (30 FPS) — MemeLoop Studio';
    } else if (studioMode === 'post') {
      nextTitle = 'Social Meme Post Card Maker (Tweet, Reddit, Breaking News) — MemeLoop Studio';
    }
    document.title = nextTitle;
    const trackedPath =
      currentPath === '/' && studioMode !== 'templates' ? `/${studioMode}` : currentPath;
    trackPageView(trackedPath, nextTitle);
  }, [currentPath, studioMode]);

  const refreshSavedMemes = () => {
    setSavedMemes(getSavedMemes());
  };

  const handleDeleteSavedMeme = (id: string) => {
    const updated = deleteMemeFromStorage(id);
    setSavedMemes(updated);
  };

  const handleToggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      if (typeof document !== 'undefined') {
        if (next) {
          document.documentElement.removeAttribute('data-initial-theme');
        } else {
          document.documentElement.setAttribute('data-initial-theme', 'light');
        }
      }
      try {
        window.localStorage.setItem('memeloop_theme', next ? 'dark' : 'light');
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleGenerate = (promptText: string) => {
    const generated = MemeGeneratorService.generateFromPrompt(promptText);
    setCurrentConfig(generated);
  };

  const handleSelectPreset = (presetConfig: MemeConfig) => {
    setCurrentConfig(presetConfig);
    setStudioMode('animated');
    if (currentPath !== '/') {
      navigateTo('/');
    }
  };

  const handleOpenTemplatesSection = () => {
    if (currentPath === '/' && studioMode === 'templates') {
      setIsTemplatesGalleryOpen(true);
    } else {
      setStudioMode('templates');
      navigateTo('/');
    }
  };

  const handleSelectTemplateFromDirectory = (templateId: string) => {
    setPendingTemplateId(templateId);
    setStudioMode('templates');
    navigateTo('/');
  };

  const handleSelectCharacter = (archetype: CharacterArchetype) => {
    const isAnimal = archetype === 'dog' || archetype === 'cat';
    const skel = currentConfig.skeletonConfig || DEFAULT_SKELETON_CONFIG;
    const app = skel.appearance || DEFAULT_APPEARANCE;

    let nextAction: SkeletonAction = skel.action;
    if (isAnimal && skel.action === 'spooky_dance') {
      nextAction = 'tail_wag';
    } else if (
      !isAnimal &&
      (skel.action === 'quadruped_run' ||
        skel.action === 'tail_wag' ||
        skel.action === 'begging' ||
        skel.action === 'pounce')
    ) {
      nextAction = 'floss';
    }

    setCurrentConfig({
      ...currentConfig,
      subjectType: 'skeleton',
      skeletonConfig: {
        ...skel,
        archetype,
        action: nextAction,
        headType: archetype === 'skeleton' ? 'skull' : 'character_face',
        appearance: {
          ...app,
          ...(archetype === 'man' ? { outfit: 'suit', shirtColor: '#0f172a' } : {}),
          ...(archetype === 'woman' ? { outfit: 'dress', shirtColor: '#ec4899', hairStyle: 'ponytail' } : {}),
          ...(archetype === 'child' ? { outfit: 'casual', shirtColor: '#eab308', pantsColor: '#2563eb' } : {}),
          ...(archetype === 'dog' ? { furColor: '#d97706' } : {}),
          ...(archetype === 'cat' ? { furColor: '#ea580c' } : {}),
        },
      },
    });
  };

  const handleExportSuccess = (result: {
    blob: Blob;
    filename: string;
    sizeBytes: number;
    format: 'gif' | 'webm' | 'png';
  }) => {
    trackEvent('meme_export', {
      format: result.format,
      studio_mode: studioMode,
      size_kb: Math.round(result.sizeBytes / 1024),
    });
    setExportResult(result);
    setIsExportModalOpen(true);
  };

  const isDedicatedSubPage =
    currentPath === '/privacy-policy' ||
    currentPath === '/about' ||
    currentPath === '/contact' ||
    currentPath === '/terms' ||
    currentPath === '/dmca';

  return (
    <div className={`min-h-screen ${isDark ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-100 text-slate-900'} flex flex-col font-sans transition-colors duration-200`}>
      {/* Top Navigation */}
      <Header
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        onOpenPresets={() => setIsPresetsOpen(true)}
        onOpenTemplates={handleOpenTemplatesSection}
        onOpenSaved={() => setIsSavedOpen(true)}
        onGoHome={() => navigateTo('/')}
        savedCount={savedMemes.length}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col gap-5">
        {isDedicatedSubPage ? (
          <Suspense fallback={<WorkspaceFallback />}>
            {currentPath === '/privacy-policy' && (
              <PrivacyPolicyPage onNavigate={navigateTo} />
            )}
            {currentPath === '/about' && (
              <AboutUsPage onNavigate={navigateTo} />
            )}
            {currentPath === '/contact' && (
              <ContactUsPage onNavigate={navigateTo} />
            )}
            {currentPath === '/terms' && (
              <TermsPage onNavigate={navigateTo} />
            )}
            {currentPath === '/dmca' && (
              <DmcaPage onNavigate={navigateTo} />
            )}
          </Suspense>
        ) : (
          <>
            {/* Compact Semantic H1 + Mode Selector Navigation */}
            <div className="w-full max-w-6xl mx-auto flex flex-col gap-3 border-b border-slate-200 dark:border-slate-700/60 pb-3">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
                <h1 className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
                  {studioMode === 'templates'
                    ? 'Free Online Meme Maker & Original Template Editor'
                    : studioMode === 'animated'
                    ? '30 FPS Animated Meme GIF & Video Loop Generator'
                    : 'Social Meme Post Card Maker — Tweet, Reddit & News'}
                </h1>
                <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-400">
                  100% Free • Zero Watermarks • No Sign-Up • Processed Locally in Browser
                </p>
              </div>

              <nav
                aria-label="Studio workspace switcher"
                className="flex flex-wrap items-center gap-1.5 bg-white dark:bg-slate-900/90 p-1.5 rounded-xl border border-slate-200 dark:border-slate-700/80 shadow-sm dark:shadow-md self-start"
              >
                <button
                  type="button"
                  onClick={() => setStudioMode('templates')}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                    studioMode === 'templates'
                      ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-md'
                      : 'text-amber-700 dark:text-amber-300/90 hover:text-amber-900 dark:hover:text-amber-200 hover:bg-amber-50 dark:hover:bg-amber-950/40'
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                  <span>🎨 Popular Meme Templates (Edit)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setStudioMode('animated')}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    studioMode === 'animated'
                      ? 'bg-purple-600 text-white shadow-md'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Film className="w-4 h-4" />
                  <span>🎬 Animated Meme Loop (GIF / Video)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setStudioMode('post')}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    studioMode === 'post'
                      ? 'bg-emerald-600 text-white shadow-md'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Share2 className={`w-4 h-4 ${studioMode === 'post' ? 'text-white' : 'text-emerald-600 dark:text-emerald-300'}`} />
                  <span>📸 Meme Post Studio (Social Cards)</span>
                </button>
              </nav>
            </div>

            {/* Prompt Input Section (Only for Animated Meme Video Generator & Social Post Cards) */}
            {studioMode !== 'templates' && (
              <Suspense fallback={null}>
                <PromptBar
                  currentPrompt={currentConfig.prompt}
                  onGenerate={handleGenerate}
                  onOpenAssistant={() => setIsAssistantOpen(true)}
                />
              </Suspense>
            )}

            {/* Character Selection Bar (Animated Video Generator Only) */}
            {studioMode === 'animated' && (
              <div className="w-full max-w-5xl mx-auto flex flex-col gap-2.5 p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-purple-50 via-white to-pink-50 dark:from-purple-950/70 dark:via-slate-900/95 dark:to-pink-950/70 border-2 border-purple-200 dark:border-purple-500/40 shadow-md dark:shadow-xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 border-b border-purple-200 dark:border-purple-500/20 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">🎭</span>
                    <div>
                      <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white tracking-wide flex items-center gap-2 flex-wrap">
                        <span>CHOOSE MOVING CHARACTER RIG</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-extrabold animate-pulse">
                          6 PROCEDURAL MODELS
                        </span>
                      </h3>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300">
                        Click any character to apply instant 30 FPS procedural dance loops with realistic faces &amp; animations!
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 self-start sm:self-auto text-[11px] font-bold text-purple-800 dark:text-purple-200 bg-purple-100 dark:bg-purple-900/50 px-3 py-1 rounded-lg border border-purple-200 dark:border-purple-500/40">
                    <span className="text-purple-600 dark:text-purple-400">Current:</span>
                    <span className="text-purple-950 dark:text-white capitalize font-black">
                      {currentConfig.subjectType === 'skeleton'
                        ? `${currentConfig.skeletonConfig?.archetype || 'skeleton'} rig`
                        : currentConfig.subjectType === 'image'
                        ? 'Uploaded Photo'
                        : `Emoji (${currentConfig.emoji || '😎'})`}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 pt-0.5">
                  {[
                    { id: 'man', label: 'Man', icon: '👨', desc: 'Suit & Casual' },
                    { id: 'woman', label: 'Woman', icon: '👩', desc: 'Dress & Hair' },
                    { id: 'child', label: 'Child', icon: '🧒', desc: 'Chibi Kid' },
                    { id: 'dog', label: 'Dog', icon: '🐶', desc: 'Wagging Pup' },
                    { id: 'cat', label: 'Cat', icon: '🐱', desc: 'Pouncing Kitty' },
                    { id: 'skeleton', label: 'Skeleton', icon: '💀', desc: 'Spooky Bones' },
                  ].map((char) => {
                    const isSelected =
                      currentConfig.subjectType === 'skeleton' &&
                      (currentConfig.skeletonConfig?.archetype || 'skeleton') === char.id;
                    return (
                      <button
                        key={char.id}
                        type="button"
                        onClick={() => handleSelectCharacter(char.id as CharacterArchetype)}
                        className={`flex flex-col items-center justify-center p-2 rounded-xl text-center transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-gradient-to-b from-purple-600 via-pink-600 to-purple-700 text-white font-extrabold shadow-lg shadow-purple-500/30 dark:shadow-purple-950 scale-105 border-2 border-purple-200 dark:border-white'
                            : 'bg-slate-50 dark:bg-slate-800/90 hover:bg-purple-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 hover:text-purple-900 dark:hover:text-white border border-slate-200 dark:border-slate-700 hover:border-purple-400'
                        }`}
                      >
                        <span className="text-2xl mb-0.5">{char.icon}</span>
                        <span className="text-xs font-bold leading-tight">{char.label}</span>
                        <span className={`text-[9px] font-normal truncate hidden sm:inline ${isSelected ? 'text-purple-100' : 'text-slate-500 dark:text-slate-400'}`}>{char.desc}</span>
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => setCurrentConfig({ ...currentConfig, subjectType: 'emoji' })}
                    className={`flex flex-col items-center justify-center p-2 rounded-xl text-center transition-all cursor-pointer ${
                      currentConfig.subjectType === 'emoji'
                        ? 'bg-gradient-to-b from-purple-600 via-pink-600 to-purple-700 text-white font-extrabold shadow-lg border-2 border-purple-200 dark:border-white'
                        : 'bg-slate-50 dark:bg-slate-800/90 hover:bg-purple-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 hover:text-purple-900 dark:hover:text-white border border-slate-200 dark:border-slate-700 hover:border-purple-400'
                    }`}
                  >
                    <span className="text-2xl mb-0.5">🌟</span>
                    <span className="text-xs font-bold leading-tight">1,350+ Emojis</span>
                    <span className={`text-[9px] font-normal truncate hidden sm:inline ${currentConfig.subjectType === 'emoji' ? 'text-purple-100' : 'text-slate-500 dark:text-slate-400'}`}>Keyboard</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCurrentConfig({ ...currentConfig, subjectType: 'image' })}
                    className={`flex flex-col items-center justify-center p-2 rounded-xl text-center transition-all cursor-pointer ${
                      currentConfig.subjectType === 'image'
                        ? 'bg-gradient-to-b from-purple-600 via-pink-600 to-purple-700 text-white font-extrabold shadow-lg border-2 border-purple-200 dark:border-white'
                        : 'bg-slate-50 dark:bg-slate-800/90 hover:bg-purple-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 hover:text-purple-900 dark:hover:text-white border border-slate-200 dark:border-slate-700 hover:border-purple-400'
                    }`}
                  >
                    <span className="text-2xl mb-0.5">🖼️</span>
                    <span className="text-xs font-bold leading-tight">Photo</span>
                    <span className={`text-[9px] font-normal truncate hidden sm:inline ${currentConfig.subjectType === 'image' ? 'text-purple-100' : 'text-slate-500 dark:text-slate-400'}`}>Upload Image</span>
                  </button>
                </div>
              </div>
            )}

            {/* Active Studio Workspace */}
            {studioMode === 'templates' ? (
              <section className="w-full max-w-6xl mx-auto">
                <MemeTemplateEditor
                  onExportSuccess={handleExportSuccess}
                  externalModalOpen={isTemplatesGalleryOpen}
                  onExternalModalClose={() => setIsTemplatesGalleryOpen(false)}
                  externalTemplateId={pendingTemplateId}
                  onExternalTemplateConsumed={() => setPendingTemplateId(null)}
                />
              </section>
            ) : studioMode === 'animated' ? (
              <Suspense fallback={<WorkspaceFallback />}>
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-6 flex flex-col items-center">
                    <CanvasPreview
                      config={currentConfig}
                      onExportSuccess={handleExportSuccess}
                      onMemeSaved={refreshSavedMemes}
                    />
                  </div>

                  <div className="lg:col-span-6 flex flex-col">
                    <ControlPanel
                      config={currentConfig}
                      onChange={setCurrentConfig}
                      onOpenEmojiPicker={() => setIsEmojiPickerOpen(true)}
                    />
                  </div>
                </section>
              </Suspense>
            ) : (
              <Suspense fallback={<WorkspaceFallback />}>
                <section className="w-full">
                  <MemePostStudio
                    memeConfig={currentConfig}
                    onExportSuccess={handleExportSuccess}
                  />
                </section>
              </Suspense>
            )}

            {/* Responsive Display Slot (Mid-Page — Paste your real Display Ad slotId to activate) */}
            <AdBanner slotId="" format="horizontal" />

            {/* Creative Suite Guide, Specs Table, Template Directory & FAQs */}
            <FAQSection onSelectTemplate={handleSelectTemplateFromDirectory} />

            {/* Responsive Display Slot (Bottom — Paste your real Display Ad slotId to activate) */}
            <AdBanner slotId="" format="auto" />
          </>
        )}
      </main>

      {/* Footer with Crawlable Dedicated Page Links (About Us, Privacy Policy, Contact Us, Terms, DMCA) */}
      <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-slate-950/80 py-8 mt-12 text-xs text-slate-600 dark:text-slate-400 transition-colors">
        <div className="max-w-7xl mx-auto px-4 flex flex-col gap-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <a
              href={withBasePath('/')}
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/');
              }}
              className="flex items-center gap-2.5 hover:opacity-90 transition-opacity"
            >
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-purple-600 via-pink-500 to-amber-400 p-[1.5px] shadow-md shadow-purple-500/20 dark:shadow-purple-950">
                <div className="w-full h-full bg-white dark:bg-slate-950 rounded-[5.5px] flex items-center justify-center text-xs">
                  ⚡
                </div>
              </div>
              <div>
                <span className="font-extrabold text-slate-900 dark:text-white text-sm tracking-tight">MemeLoop Studio</span>
                <span className="text-slate-400 dark:text-slate-500 mx-1.5">•</span>
                <span className="text-slate-600 dark:text-slate-400 text-xs">Free Meme Templates &amp; Animated GIF Maker</span>
              </div>
            </a>

            <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <a
                href={withBasePath('/about')}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/about');
                }}
                className={`transition-colors ${
                  currentPath === '/about' ? 'text-purple-700 dark:text-purple-400 font-bold' : 'hover:text-purple-700 dark:hover:text-purple-400'
                }`}
              >
                About Us
              </a>
              <span className="text-slate-300 dark:text-slate-600">•</span>
              <a
                href={withBasePath('/privacy-policy')}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/privacy-policy');
                }}
                className={`transition-colors ${
                  currentPath === '/privacy-policy' ? 'text-purple-700 dark:text-purple-400 font-bold' : 'hover:text-purple-700 dark:hover:text-purple-400'
                }`}
              >
                Privacy Policy
              </a>
              <span className="text-slate-300 dark:text-slate-600">•</span>
              <a
                href={withBasePath('/contact')}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/contact');
                }}
                className={`transition-colors ${
                  currentPath === '/contact' ? 'text-purple-700 dark:text-purple-400 font-bold' : 'hover:text-purple-700 dark:hover:text-purple-400'
                }`}
              >
                Contact Us
              </a>
              <span className="text-slate-300 dark:text-slate-600">•</span>
              <a
                href={withBasePath('/terms')}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/terms');
                }}
                className={`transition-colors ${
                  currentPath === '/terms' ? 'text-purple-700 dark:text-purple-400 font-bold' : 'hover:text-purple-700 dark:hover:text-purple-400'
                }`}
              >
                Terms of Service
              </a>
              <span className="text-slate-300 dark:text-slate-600">•</span>
              <a
                href={withBasePath('/dmca')}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/dmca');
                }}
                className={`transition-colors ${
                  currentPath === '/dmca' ? 'text-emerald-700 dark:text-emerald-400 font-bold' : 'hover:text-emerald-700 dark:hover:text-emerald-400'
                }`}
              >
                DMCA / Copyright
              </a>
            </nav>
          </div>

          <div className="border-t border-slate-200 dark:border-slate-800/60 pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-500">
            <p>
              &copy; {new Date().getFullYear()} MemeLoop Studio. 100% Client-Side Local Processing • Powered by HTML5 Canvas.
            </p>
            <p className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
              <span>100% Free &amp; Private • Zero Watermarks</span>
            </p>
          </div>
        </div>
      </footer>

      {/* Lazy-Loaded Modals */}
      <Suspense fallback={null}>
        {isPresetsOpen && (
          <PresetGalleryModal
            isOpen={isPresetsOpen}
            onClose={() => setIsPresetsOpen(false)}
            onSelectPreset={handleSelectPreset}
            currentPresetId={currentConfig.id}
          />
        )}

        {isAssistantOpen && (
          <PromptAssistantModal
            isOpen={isAssistantOpen}
            onClose={() => setIsAssistantOpen(false)}
            onApplyConfig={(cfg) => {
              setCurrentConfig(cfg);
              if (currentPath !== '/') navigateTo('/');
            }}
          />
        )}

        {isSavedOpen && (
          <SavedMemesModal
            isOpen={isSavedOpen}
            onClose={() => setIsSavedOpen(false)}
            savedMemes={savedMemes}
            onLoadMeme={(cfg) => {
              setCurrentConfig(cfg);
              setStudioMode('animated');
              if (currentPath !== '/') navigateTo('/');
            }}
            onDeleteMeme={handleDeleteSavedMeme}
          />
        )}

        {isEmojiPickerOpen && (
          <EmojiPickerModal
            isOpen={isEmojiPickerOpen}
            onClose={() => setIsEmojiPickerOpen(false)}
            onSelectEmoji={(emoji) => {
              setCurrentConfig((prev) => ({
                ...prev,
                subjectType: 'emoji',
                emoji,
              }));
            }}
            currentEmoji={currentConfig.emoji}
          />
        )}

        {isExportModalOpen && (
          <ExportModal
            isOpen={isExportModalOpen}
            onClose={() => setIsExportModalOpen(false)}
            exportResult={exportResult}
          />
        )}
      </Suspense>
    </div>
  );
};

export default App;
