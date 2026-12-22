'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * The real site, running inside a scaled desktop-width frame.
 * `width` is the virtual viewport the site renders at; the frame is scaled to fit its box.
 */
export default function LivePreview({ url, title, width = 1280, interactive = true }: { url: string; title: string; width?: number; interactive?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [h, setH] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const s = Math.min(1, el.clientWidth / width);
      setScale(s);
      setH(el.clientHeight / s);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);

  return (
    <div ref={box} className="lp" data-lenis-prevent>
      {!loaded && <div className="lp-load" aria-hidden><span />Loading the live site…</div>}
      {scale > 0 && (
        <iframe
          src={url}
          title={`${title}: live site`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          onLoad={() => setLoaded(true)}
          style={{ width, height: h, transform: `scale(${scale})`, pointerEvents: interactive ? 'auto' : 'none' }}
        />
      )}
    </div>
  );
}
