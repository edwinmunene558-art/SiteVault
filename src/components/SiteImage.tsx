import {LayoutTemplate} from 'lucide-react';
import {useState} from 'react';

interface SiteImageProps {
  src?: string;
  alt: string;
  title: string;
  category: string;
  className?: string;
  priority?: boolean;
}

export function SiteImage({
  src,
  alt,
  title,
  category,
  className = '',
  priority = false,
}: SiteImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#141D33] via-[#0E1526] to-[#0A0F1C] p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'radial-gradient(circle at 80% 20%, rgba(245, 197, 66, 0.22), transparent 55%)',
          }}
        />
        <div className="relative flex items-center justify-between text-xs text-slate-400">
          <span className="font-mono uppercase tracking-wider text-[#F5C542]">
            {category || 'Website'}
          </span>
          <LayoutTemplate className="h-4 w-4 text-slate-500" />
        </div>
        <div className="relative my-auto space-y-2 py-4">
          <div className="h-2.5 w-20 rounded bg-slate-700/70" />
          <p className="font-display text-lg font-semibold leading-snug text-slate-100">
            {title}
          </p>
          <div className="grid grid-cols-3 gap-2 pt-2">
            <div className="h-10 rounded border border-slate-800 bg-slate-900/70" />
            <div className="h-10 rounded border border-slate-800 bg-slate-900/70" />
            <div className="h-10 rounded border border-slate-800 bg-slate-900/70" />
          </div>
        </div>
        <div className="relative text-xs text-slate-500">
          Responsive layout · Ready to launch
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
