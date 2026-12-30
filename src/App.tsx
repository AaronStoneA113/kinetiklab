import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, Moon, RotateCcw, Sun, X } from 'lucide-react';

type LabMode = 'spring' | 'glass' | 'text' | 'layout';

const LAYOUT_CARDS = [
  { id: 'a', label: '01 · Spring' },
  { id: 'b', label: '02 · Glass' },
  { id: 'c', label: '03 · Stagger' },
  { id: 'd', label: '04 · Layout' },
];

export default function App() {
  const [darkShell, setDarkShell] = useState(true);
  const [mode, setMode] = useState<LabMode>('spring');
  const [stiffness, setStiffness] = useState(280);
  const [damping, setDamping] = useState(22);
  const [mass, setMass] = useState(1);
  const [toggled, setToggled] = useState(false);

  const [blur, setBlur] = useState(16);
  const [opacity, setOpacity] = useState(0.18);
  const [sampleText, setSampleText] = useState('MotionLab');
  const [replayKey, setReplayKey] = useState(0);
  const [cards, setCards] = useState(LAYOUT_CARDS);
  const [copied, setCopied] = useState(false);
  const [smokeOpen, setSmokeOpen] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!smokeOpen && !lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSmokeOpen(false);
        setLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [smokeOpen, lightboxOpen]);

  const snippet = useMemo(() => {
    if (mode === 'spring') {
      return `<motion.div\n  animate={{ x: toggled ? 120 : 0, scale: toggled ? 1.08 : 1 }}\n  transition={{ type: "spring", stiffness: ${stiffness}, damping: ${damping}, mass: ${mass} }}\n/>`;
    }
    if (mode === 'glass') {
      return `backdrop-filter: blur(${blur}px) saturate(160%);\nbackground: rgba(255, 255, 255, ${opacity});\nborder: 1px solid rgba(255, 255, 255, 0.25);`;
    }
    if (mode === 'layout') {
      return `<motion.div\n  layout\n  transition={{ type: "spring", stiffness: ${stiffness}, damping: ${damping}, mass: ${mass} }}\n/>`;
    }
    return `transition={{ type: "spring", stiffness: ${stiffness}, damping: ${damping}, delay: i * 0.04 }}`;
  }, [mode, stiffness, damping, mass, blur, opacity]);

  const copySnippet = async () => {
    await navigator.clipboard.writeText(snippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      data-theme={darkShell ? 'dark' : 'light'}
      className="min-h-screen flex flex-col"
      style={{ background: 'var(--shell-bg)', color: 'var(--shell-text)' }}
    >
      <header
        className="px-6 py-3 flex items-center justify-between border-b"
        style={{ background: 'var(--shell-surface)', borderColor: 'var(--shell-border)' }}
      >
        <div className="flex items-center gap-2.5">
          <img src="/favicon.svg" alt="" width="24" height="24" className="w-6 h-6" />
          <h1 className="text-base font-semibold tracking-tight">MotionLab</h1>
        </div>
        <button
          type="button"
          onClick={() => setDarkShell((d) => !d)}
          aria-label={darkShell ? 'Switch to light mode' : 'Switch to dark mode'}
          className="w-9 h-9 rounded-lg border inline-flex items-center justify-center cursor-pointer"
          style={{
            borderColor: 'var(--shell-border)',
            background: 'var(--shell-bg)',
            color: 'var(--shell-text)',
          }}
        >
          {darkShell ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </header>

      <main className="flex-1 px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <aside className="lg:col-span-4 space-y-4">
          <section className="card p-4 space-y-3">
            <h2 className="text-xs font-semibold" style={{ color: 'var(--shell-muted)' }}>
              Playground
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(
                [
                  ['spring', 'Spring'],
                  ['glass', 'Glass'],
                  ['text', 'Stagger'],
                  ['layout', 'Layout'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setMode(id)}
                  className="py-1.5 rounded-lg text-xs font-medium border cursor-pointer"
                  style={{
                    borderColor: mode === id ? 'var(--shell-accent)' : 'var(--shell-border)',
                    background: mode === id ? 'var(--shell-accent)' : 'transparent',
                    color: mode === id ? 'var(--shell-accent-fg)' : 'var(--shell-text)',
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </section>

          <section className="card p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-semibold" style={{ color: 'var(--shell-muted)' }}>
                Controls
              </h2>
              <button
                type="button"
                onClick={() => {
                  if (mode === 'spring') setToggled((t) => !t);
                  else if (mode === 'layout') {
                    setCards((prev) => [...prev].sort(() => Math.random() - 0.5));
                  } else setReplayKey((k) => k + 1);
                }}
                className="px-2.5 py-1 rounded-md border text-xs inline-flex items-center gap-1 cursor-pointer"
                style={{ borderColor: 'var(--shell-border)' }}
              >
                <RotateCcw className="w-3 h-3" />
                {mode === 'spring' ? 'Toggle' : mode === 'layout' ? 'Shuffle' : 'Replay'}
              </button>
            </div>

            {mode !== 'glass' ? (
              <div className="space-y-3">
                <label className="block space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span style={{ color: 'var(--shell-muted)' }}>Stiffness</span>
                    <span className="font-mono">{stiffness}</span>
                  </div>
                  <input
                    type="range"
                    min={60}
                    max={600}
                    value={stiffness}
                    onChange={(e) => setStiffness(Number(e.target.value))}
                    className="w-full"
                  />
                </label>
                <label className="block space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span style={{ color: 'var(--shell-muted)' }}>Damping</span>
                    <span className="font-mono">{damping}</span>
                  </div>
                  <input
                    type="range"
                    min={4}
                    max={60}
                    value={damping}
                    onChange={(e) => setDamping(Number(e.target.value))}
                    className="w-full"
                  />
                </label>
                <label className="block space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span style={{ color: 'var(--shell-muted)' }}>Mass</span>
                    <span className="font-mono">{mass}</span>
                  </div>
                  <input
                    type="range"
                    min={0.5}
                    max={3}
                    step={0.1}
                    value={mass}
                    onChange={(e) => setMass(Number(e.target.value))}
                    className="w-full"
                  />
                </label>
                {mode === 'text' && (
                  <input
                    type="text"
                    value={sampleText}
                    onChange={(e) => setSampleText(e.target.value)}
                    placeholder="Text to animate"
                    className="w-full px-3 py-1.5 rounded-lg border text-xs outline-none"
                    style={{
                      background: 'var(--shell-bg)',
                      borderColor: 'var(--shell-border)',
                      color: 'var(--shell-text)',
                    }}
                  />
                )}
              </div>
            ) : (
              <div className="space-y-3">
                <label className="block space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span style={{ color: 'var(--shell-muted)' }}>Backdrop Blur</span>
                    <span className="font-mono">{blur}px</span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={36}
                    value={blur}
                    onChange={(e) => setBlur(Number(e.target.value))}
                    className="w-full"
                  />
                </label>
                <label className="block space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span style={{ color: 'var(--shell-muted)' }}>Surface Opacity</span>
                    <span className="font-mono">{opacity}</span>
                  </div>
                  <input
                    type="range"
                    min={0.05}
                    max={0.5}
                    step={0.01}
                    value={opacity}
                    onChange={(e) => setOpacity(Number(e.target.value))}
                    className="w-full"
                  />
                </label>
              </div>
            )}
          </section>

          <section className="card p-4 space-y-2">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-semibold" style={{ color: 'var(--shell-muted)' }}>
                Snippet
              </h2>
              <button
                type="button"
                onClick={() => void copySnippet()}
                className="px-2.5 py-1 rounded-md border text-xs inline-flex items-center gap-1 cursor-pointer"
                style={{ borderColor: 'var(--shell-border)' }}
              >
                {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                Copy
              </button>
            </div>
            <pre
              className="p-3 rounded-lg border text-xs font-mono overflow-x-auto"
              style={{ background: 'var(--shell-bg)', borderColor: 'var(--shell-border)' }}
            >
              {snippet}
            </pre>
          </section>
        </aside>

        <section className="lg:col-span-8 card p-6 flex items-center justify-center min-h-[420px] relative overflow-hidden">
          {mode === 'spring' && (
            <div className="flex flex-col items-center gap-4">
              <motion.button
                type="button"
                onClick={() => setToggled((t) => !t)}
                animate={{
                  x: toggled ? 90 : -90,
                  rotate: toggled ? 12 : -12,
                  scale: toggled ? 1.08 : 1,
                }}
                transition={{ type: 'spring', stiffness, damping, mass }}
                className="px-6 py-4 rounded-2xl font-semibold text-sm shadow-lg cursor-pointer"
                style={{ background: 'var(--shell-accent)', color: 'var(--shell-accent-fg)' }}
              >
                Click to Spring
              </motion.button>
              <span className="text-xs" style={{ color: 'var(--shell-muted)' }}>
                Click the pill or press Toggle
              </span>
            </div>
          )}

          {mode === 'glass' && (
            <div className="relative w-full h-80 rounded-xl overflow-hidden flex items-center justify-center bg-slate-950">
              <div
                className="w-44 h-44 rounded-full absolute -top-6 -left-6"
                style={{ background: '#7c3aed' }}
              />
              <div
                className="w-48 h-48 rounded-full absolute -bottom-8 right-6"
                style={{ background: '#06b6d4' }}
              />
              <motion.div
                drag
                dragConstraints={{ left: -120, right: 120, top: -60, bottom: 60 }}
                whileDrag={{ scale: 1.03 }}
                className="relative z-10 w-72 p-5 rounded-2xl text-white cursor-grab active:cursor-grabbing"
                style={{
                  backdropFilter: `blur(${blur}px) saturate(160%)`,
                  WebkitBackdropFilter: `blur(${blur}px) saturate(160%)`,
                  background: `rgba(255, 255, 255, ${opacity})`,
                  border: '1px solid rgba(255, 255, 255, 0.28)',
                }}
              >
                <div className="text-sm font-semibold">Liquid Glass Card</div>
                <p className="text-xs opacity-80 mt-1">
                  Drag me over the shapes to test blur &amp; refraction.
                </p>
              </motion.div>
            </div>
          )}

          {mode === 'text' && (
            <div key={replayKey} className="flex flex-wrap justify-center gap-0.5">
              {(sampleText || 'MotionLab').split('').map((ch, i) => (
                <motion.span
                  key={`${ch}-${i}`}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ type: 'spring', stiffness, damping, mass, delay: i * 0.04 }}
                  className="text-4xl sm:text-5xl font-bold tracking-tight inline-block"
                >
                  {ch === ' ' ? '\u00A0' : ch}
                </motion.span>
              ))}
            </div>
          )}

          {mode === 'layout' && (
            <div className="grid grid-cols-2 gap-4 w-full max-w-md">
              {cards.map((c) => (
                <motion.button
                  key={c.id}
                  layout
                  type="button"
                  onClick={() => setCards((prev) => [...prev].sort(() => Math.random() - 0.5))}
                  transition={{ type: 'spring', stiffness, damping, mass }}
                  className="p-6 rounded-2xl border text-sm font-semibold text-left cursor-pointer"
                  style={{
                    background: 'var(--shell-bg)',
                    borderColor: 'var(--shell-border)',
                  }}
                >
                  {c.label}
                </motion.button>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer
        className="px-6 py-4 text-xs flex flex-wrap items-center justify-between gap-3 border-t"
        style={{ borderColor: 'var(--shell-border)', color: 'var(--shell-muted)' }}
      >
        <span>MotionLab · 100% Offline</span>
        <div className="flex items-center gap-4">
          <div className="relative">
            {smokeOpen && (
              <div
                role="dialog"
                aria-label="Buy me a smoke UPI QR"
                className="absolute bottom-8 left-0 sm:left-auto sm:right-0 w-56 p-3 rounded-xl border shadow-xl z-40 space-y-2"
                style={{
                  background: 'var(--shell-surface)',
                  borderColor: 'var(--shell-border)',
                  color: 'var(--shell-text)',
                }}
              >
                <div className="flex items-center justify-between">
                  <strong className="text-xs font-semibold">Scan &amp; Pay</strong>
                  <button
                    type="button"
                    onClick={() => setSmokeOpen(false)}
                    aria-label="Close QR popup"
                    className="p-1 rounded hover:opacity-80 cursor-pointer"
                    style={{ color: 'var(--shell-muted)' }}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSmokeOpen(false);
                    setLightboxOpen(true);
                  }}
                  aria-label="Open full-screen QR"
                  className="w-full p-2 rounded-lg bg-black cursor-zoom-in block"
                >
                  <img
                    src="/assets/smoke-qr.png"
                    alt="Abhishek Roy UPI QR Code"
                    className="w-full h-auto rounded"
                  />
                </button>
                <p className="text-[11px] text-center" style={{ color: 'var(--shell-muted)' }}>
                  Click QR for full screen · Any UPI app
                </p>
              </div>
            )}
            <button
              type="button"
              onClick={() => setSmokeOpen((v) => !v)}
              aria-expanded={smokeOpen}
              className="hover:underline cursor-pointer"
              style={{ color: 'var(--shell-text)' }}
            >
              🚬 Buy me a smoke
            </button>
          </div>
          <a
            href="https://buymeachai.in/roy_a13"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
            style={{ color: 'var(--shell-text)' }}
          >
            ☕ Buy me a chai
          </a>
          <a
            href="https://www.buymeacoffee.com/roy_a13"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
            style={{ color: 'var(--shell-text)' }}
          >
            🍺 Buy me a coffee
          </a>
        </div>
      </footer>

      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full-screen QR Preview"
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="rounded-xl border p-4 max-w-sm w-full space-y-3"
            style={{
              background: 'var(--shell-surface)',
              borderColor: 'var(--shell-border)',
              color: 'var(--shell-text)',
            }}
          >
            <div className="flex items-center justify-between text-xs font-medium">
              <span>🚬 Buy me a smoke · Scan with any UPI app</span>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="px-2.5 py-1 rounded-md border text-xs cursor-pointer"
                style={{ borderColor: 'var(--shell-border)' }}
              >
                Close
              </button>
            </div>
            <img
              src="/assets/smoke-qr.png"
              alt="Abhishek Roy UPI QR Code"
              className="w-full h-auto rounded-lg bg-black p-2"
            />
          </div>
        </div>
      )}
    </div>
  );
}
