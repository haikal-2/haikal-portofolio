'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { copyTextWithFallback } from '@/utils/clipboard';

interface CopyEmailButtonProps {
  email: string;
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  const handleCopy = async () => {
    const ok = await copyTextWithFallback(email);
    setStatus(ok ? 'copied' : 'error');
    window.setTimeout(() => setStatus('idle'), 2400);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-line px-2.5 text-xs font-medium text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
    >
      {status === 'copied' ? (
        <>
          <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          Copied
        </>
      ) : status === 'error' ? (
        'Copy failed'
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          Copy
        </>
      )}
    </button>
  );
}
