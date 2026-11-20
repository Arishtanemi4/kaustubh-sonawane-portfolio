import { useEffect, useRef, useState } from 'react';

// Clipboard write with a fallback for non-secure contexts / older browsers.
async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      /* fall through to legacy path */
    }
  }
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.appendChild(area);
  area.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  document.body.removeChild(area);
  return ok;
}

const CopyButton = ({ value, label = 'value', children = 'copy' }) => {
  const [status, setStatus] = useState('idle'); // idle | copied | failed
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleClick = async () => {
    const ok = await copyText(value);
    setStatus(ok ? 'copied' : 'failed');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus('idle'), 1800);
  };

  const text = status === 'copied' ? 'copied ✓' : status === 'failed' ? 'failed' : children;

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`Copy ${label}`}
      className={`shrink-0 border px-2 py-0.5 text-xs transition-colors ${
        status === 'copied'
          ? 'border-term-green text-term-green'
          : status === 'failed'
            ? 'border-red-400 text-red-400'
            : 'border-term-gray/50 text-term-gray hover:border-term-cyan hover:text-term-cyan'
      }`}
    >
      <span aria-live="polite">[{text}]</span>
    </button>
  );
};

export default CopyButton;
