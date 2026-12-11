import { useState } from 'react';
import { MessageCircle } from 'lucide-react';

export default function DemoWhatsAppButton({
  label = 'WhatsApp (Demo)',
  className = '',
  fullWidth = false,
}) {
  const [noticed, setNoticed] = useState(false);

  return (
    <div className={fullWidth ? 'w-full' : 'inline-flex flex-col items-start'}>
      <button
        type="button"
        onClick={() => setNoticed((prev) => !prev)}
        aria-live="polite"
        className={`inline-flex items-center justify-center gap-2 rounded-full transition-colors cursor-pointer ${
          fullWidth ? 'w-full' : ''
        } ${className}`}
      >
        <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
        <span>{label}</span>
      </button>
      {noticed && (
        <p className="mt-2 text-xs text-slate-300 bg-slate-900/90 border border-white/15 rounded-lg px-3 py-1.5 max-w-xs">
          Demo mode: WhatsApp messaging is disabled in this portfolio redesign concept.
        </p>
      )}
    </div>
  );
}
