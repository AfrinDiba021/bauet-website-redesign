import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

export function Reveal({ children, className = '', delayMs = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`reveal-up ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

interface EyebrowProps {
  text: string;
  light?: boolean;
}

export function SectionEyebrow({ text, light = false }: EyebrowProps) {
  return (
    <div className="inline-flex items-center gap-3 mb-4">
      <span className="h-[1.5px] w-8 bg-[#C5A052]" aria-hidden="true" />
      <span
        className={`text-[11px] font-semibold uppercase tracking-[0.22em] ${
          light ? 'text-[#D9BA76]' : 'text-[#174C3C]'
        }`}
      >
        {text}
      </span>
    </div>
  );
}
