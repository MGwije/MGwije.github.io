import React, { useEffect, useRef } from 'react';

interface AdBannerProps {
  slotId: string;
  client?: string;
  format?: 'auto' | 'rectangle' | 'horizontal';
  responsive?: boolean;
  className?: string;
}

const DEFAULT_CLIENT = 'ca-pub-1534523266459191';

const ENV_CLIENT =
  (import.meta as unknown as { env?: Record<string, string | undefined> }).env
    ?.VITE_ADSENSE_CLIENT || DEFAULT_CLIENT;

function isValidPublisherId(id: string): boolean {
  return /^ca-pub-\d{10,20}$/.test(id.trim());
}

function isValidSlotId(id: string): boolean {
  return /^\d{6,20}$/.test(id.trim());
}

/**
 * Production-optimized responsive display ad container.
 * - Renders nothing until a real Display Ad Unit slotId is configured
 *   (prevents 400 errors or empty placeholder boxes before manual slots are created).
 * - Reserves CLS-safe vertical height and generous spacing away from interactive studio controls.
 */
export const AdBanner: React.FC<AdBannerProps> = ({
  slotId,
  client,
  format = 'auto',
  responsive = true,
  className = '',
}) => {
  const publisherId = (client || ENV_CLIENT).trim();
  const cleanSlotId = (slotId || '').trim();
  const isActive = isValidPublisherId(publisherId) && isValidSlotId(cleanSlotId);
  const pushedRef = useRef(false);

  useEffect(() => {
    if (!isActive || pushedRef.current) return;
    try {
      const win = window as unknown as { adsbygoogle?: unknown[] };
      if (typeof window !== 'undefined' && win.adsbygoogle) {
        win.adsbygoogle.push({});
        pushedRef.current = true;
      }
    } catch {
      // Gracefully ignore when ad script is blocked or not yet loaded
    }
  }, [isActive, cleanSlotId]);

  if (!isActive) {
    return null;
  }

  return (
    <aside
      aria-label="Sponsored content"
      className={`w-full flex flex-col items-center my-6 py-2 overflow-hidden ${className}`}
    >
      <span className="text-[10px] uppercase tracking-widest text-slate-500 mb-1.5 select-none">
        Advertisement
      </span>

      <div className="w-full max-w-4xl min-h-[90px] sm:min-h-[100px] flex items-center justify-center overflow-hidden">
        <ins
          className="adsbygoogle"
          style={{ display: 'block', minHeight: '90px', width: '100%' }}
          data-ad-client={publisherId}
          data-ad-slot={cleanSlotId}
          data-ad-format={format}
          data-full-width-responsive={responsive ? 'true' : 'false'}
        />
      </div>
    </aside>
  );
};
