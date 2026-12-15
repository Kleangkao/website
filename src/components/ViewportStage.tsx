import React, { useEffect, useRef, useState } from 'react';

interface ViewportStageProps {
  className?: string;
  children: React.ReactNode;
}

/**
 * Only mounts heavy looping animations while the card is near the viewport,
 * keeping 80–100 live motion cards running at a smooth 60fps.
 */
export const ViewportStage: React.FC<ViewportStageProps> = ({ className = '', children }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setVisible(entry.isIntersecting);
      },
      { rootMargin: '160px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {visible ? children : <div className="h-full w-full bg-[#071734]" />}
    </div>
  );
};
