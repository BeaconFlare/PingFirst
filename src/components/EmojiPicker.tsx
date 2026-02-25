"use client";

import { useState, useRef, useEffect } from "react";

const EMOJIS = [
  "😀", "😊", "😍", "🥰", "😘", "🤗", "👍", "👋", "❤️", "💕", "💖", "💗",
  "😂", "🥹", "😅", "🤣", "😭", "😢", "😤", "😡", "🤔", "😏", "😴", "🥱",
  "🎉", "🎊", "✨", "🌟", "💫", "🔥", "💯", "✅", "❌", "❤️‍🔥", "💔", "💋",
  "🌹", "🌸", "🌺", "🌻", "🌷", "💐", "🍀", "🌈", "☀️", "🌙", "⭐", "💫",
  "🙏", "👏", "🤝", "💪", "✌️", "🤞", "🤟", "👌", "👍", "👎", "👀", "💀",
];

type Props = {
  onSelect: (emoji: string) => void;
  className?: string;
};

export default function EmojiPicker({ onSelect, className = "" }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  return (
    <div ref={ref} className={`relative shrink-0 ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="h-12 w-12 shrink-0 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-700 dark:hover:text-slate-300 transition-colors"
        aria-label="Insert emoji"
      >
        <span className="text-xl">😀</span>
      </button>
      {open && (
        <div
          className="absolute bottom-full left-0 mb-2 p-4 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 z-50"
          style={{ width: 320, minHeight: 240 }}
        >
          <div className="grid grid-cols-8 gap-2">
            {EMOJIS.map((emoji) => (
              <button
                key={emoji}
                type="button"
                onClick={() => {
                  onSelect(emoji);
                  setOpen(false);
                }}
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-xl transition-colors"
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
