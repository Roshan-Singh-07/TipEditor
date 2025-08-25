// src/extensions/SpellChecker.ts
import { Extension } from "@tiptap/core";
import { Plugin, PluginKey } from "prosemirror-state";
import { Decoration, DecorationSet } from "prosemirror-view";
import { loadSpell } from "../utils/spell";

const WORD_RE = /[A-Za-z']+/g;

export const Spellcheck = Extension.create({
  name: "spellcheck",

  addProseMirrorPlugins() {
    const key = new PluginKey("spellcheck");
    let spell: any = null;
    let ready = false;

    // warm up dictionary (non-blocking)
    loadSpell().then((s) => {
      spell = s;
      ready = true;
      // kick a re-render to compute decorations
      if (this.editor?.view) {
        this.editor.view.dispatch(
          this.editor.view.state.tr.setMeta("spellcheck:ready", true)
        );
      }
    });

    return [
      new Plugin({
        key,
        props: {
          decorations: (state) => {
            if (!ready || !spell) return null;

            const { doc } = state;
            const decos: Decoration[] = [];

            doc.descendants((node, pos) => {
              if (!node.isText || !node.text) return;
              WORD_RE.lastIndex = 0;
              let m: RegExpExecArray | null;

              while ((m = WORD_RE.exec(node.text)) !== null) {
                const word = m[0];
                const from = pos + m.index;
                const to = from + word.length;

                if (!spell.correct(word)) {
                  decos.push(
                    Decoration.inline(from, to, {
                      class: "spell-error",
                      "data-from": String(from),
                      "data-to": String(to),
                      "data-word": word,
                    })
                  );
                }
              }
            });

            return decos.length ? DecorationSet.create(doc, decos) : null;
          },
        },
      }),
    ];
  },
});
