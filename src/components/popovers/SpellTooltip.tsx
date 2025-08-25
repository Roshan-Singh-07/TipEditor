// src/components/popovers/SpellTooltip.tsx
import React, { useEffect, useState } from "react";
import { Editor } from "@tiptap/react";
import { createPortal } from "react-dom";

type Props = { editor: Editor };

export const SpellTooltip: React.FC<Props> = ({ editor }) => {
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
  const [range, setRange] = useState<{ from: number; to: number } | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  useEffect(() => {
    if (!editor || !editor.view) return;

    const rootEl = editor.view.dom as HTMLElement;
    const onOver = (e: Event) => {
      const t = e.target as HTMLElement;
      if (!t || !t.classList?.contains("spell-error")) {
        setPos(null);
        return;
      }
      const from = Number(t.dataset.from);
      const to = Number(t.dataset.to);
      const word = t.dataset.word || t.textContent || "";
      const rect = t.getBoundingClientRect();

      const spell = (window as any).spell;
      setSuggestions(spell ? spell.suggest(word) : []);
      setRange({ from, to });
      setPos({
        top: rect.bottom + window.scrollY,
        left: rect.left + window.scrollX,
      });
    };

    const onScrollOrKey = () => setPos(null);
    const onClickOutside = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      if (!el.closest?.("[data-spell-tooltip]")) setPos(null);
    };

    rootEl.addEventListener("mousemove", onOver);
    window.addEventListener("scroll", onScrollOrKey, true);
    window.addEventListener("keydown", onScrollOrKey, true);
    document.addEventListener("mousedown", onClickOutside);

    return () => {
      rootEl.removeEventListener("mousemove", onOver);
      window.removeEventListener("scroll", onScrollOrKey, true);
      window.removeEventListener("keydown", onScrollOrKey, true);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, [editor]);

  const replaceWord = (text: string) => {
    if (!range) return;
    editor
      .chain()
      .focus()
      .deleteRange(range)
      .insertContentAt(range.from, text)
      .run();
    setPos(null);
  };

  if (!pos || suggestions.length === 0) return null;

  return createPortal(
    <div
      data-spell-tooltip
      style={{
        position: "fixed",
        top: pos.top,
        left: pos.left,
        zIndex: 9999,
        maxWidth: 240,
      }}
      className="bg-gray-900 text-white text-sm rounded shadow-lg p-1"
    >
      {suggestions.map((s) => (
        <button
          key={s}
          onMouseDown={(e) => e.preventDefault()} // don't blur editor
          onClick={() => replaceWord(s)}
          className="w-full text-left px-2 py-1 rounded hover:bg-gray-800"
        >
          {s}
        </button>
      ))}
    </div>,
    document.body
  );
};
