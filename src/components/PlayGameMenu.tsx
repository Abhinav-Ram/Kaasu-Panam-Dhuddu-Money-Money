import { ChangeEvent, useEffect, useRef, useState } from 'react';
import { ChevronDown, FileUp, Play, ShieldAlert, SlidersHorizontal, Sparkles } from 'lucide-react';

interface PlayGameMenuProps {
  isActive: boolean;
  onNewGame: () => void;
  onLoadAntiCrash: () => void;
  onLoadFile: (e: ChangeEvent<HTMLInputElement>) => void;
  onManualSetup: () => void;
}

// Short summary of the auto-saved game, or null if there isn't one
const getAntiCrashSummary = (): string | null => {
  try {
    const save = JSON.parse(localStorage.getItem('kpdmm_latest_game') || 'null');
    if (!save?.players) return null;
    const count = Object.keys(save.players).length;
    const time = new Date(save.timestamp).toLocaleString([], { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
    return `${count} players, saved ${time}`;
  } catch {
    return null;
  }
};

const itemClass = 'w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-black/5 transition-colors disabled:opacity-40 disabled:hover:bg-transparent disabled:cursor-not-allowed';

const ItemText = ({ title, hint }: { title: string; hint: string }) => (
  <span>
    <span className="block text-sm font-bold">{title}</span>
    <span className="block text-[11px] opacity-60">{hint}</span>
  </span>
);

export const PlayGameMenu = ({ isActive, onNewGame, onLoadAntiCrash, onLoadFile, onManualSetup }: PlayGameMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  // Close on an outside click or Escape
  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setIsOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const pick = (action: () => void) => () => {
    setIsOpen(false);
    action();
  };

  const antiCrashSummary = isOpen ? getAntiCrashSummary() : null;

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className={`flex items-center gap-2 px-4 py-2 border border-black rounded-sm transition-colors ${isActive ? 'bg-black text-white' : 'hover:bg-black/5'}`}
      >
        <Sparkles size={18} />
        <span>Play Game</span>
        <ChevronDown size={16} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <input
        ref={fileRef}
        type="file"
        accept=".json"
        className="hidden"
        onChange={(e) => {
          setIsOpen(false);
          onLoadFile(e);
          e.target.value = ''; // Lets the same file be picked again
        }}
      />

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-72 bg-white border border-black rounded-sm shadow-xl z-[200] divide-y divide-black/10">
          <button onClick={pick(onNewGame)} className={itemClass}>
            <Play size={18} className="shrink-0" />
            <ItemText title="New Game" hint="Start from the beginning" />
          </button>
          <button onClick={pick(onLoadAntiCrash)} disabled={!antiCrashSummary} className={itemClass}>
            <ShieldAlert size={18} className="shrink-0" />
            <ItemText title="Load Game from Anti-Crash" hint={antiCrashSummary || 'No saved game yet'} />
          </button>
          <button onClick={() => fileRef.current?.click()} className={itemClass}>
            <FileUp size={18} className="shrink-0" />
            <ItemText title="Load Game from File" hint="Pick a .json save file" />
          </button>
          <button onClick={pick(onManualSetup)} className={itemClass}>
            <SlidersHorizontal size={18} className="shrink-0" />
            <ItemText title="Manual Setup" hint="Enter the players and board yourself" />
          </button>
        </div>
      )}
    </div>
  );
};
