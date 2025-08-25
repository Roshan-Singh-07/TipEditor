// src/utils/spell.ts
import nspell from "nspell";

let spellPromise: Promise<ReturnType<typeof nspell>> | null = null;

export function loadSpell() {
  if (!spellPromise) {
    spellPromise = Promise.all([
      fetch("/en_US.aff.txt").then((r) => r.text()),
      fetch("/en_US.dic").then((r) => r.text()),
    ]).then(([aff, dic]) => {
      const s = nspell(aff, dic);
      (window as any).spell = s; // optional global access
      return s;
    });
  }
  return spellPromise;
}
