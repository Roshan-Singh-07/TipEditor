// src/context/EditorContext.tsx
import { useEditor, Editor as TiptapEditor } from "@tiptap/react";
import React, {
  createContext,
  useContext,
  type ReactNode,
  useEffect,
} from "react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import Heading from "@tiptap/extension-heading";
import TaskList from "@tiptap/extension-task-list";
import TaskItem from "@tiptap/extension-task-item";
import Highlight from "@tiptap/extension-highlight";
import Superscript from "@tiptap/extension-superscript";
import Subscript from "@tiptap/extension-subscript";
import TextAlign from "@tiptap/extension-text-align";
import Placeholder from "@tiptap/extension-placeholder";
import { Spellcheck } from "../Extensions/SpellChecker";
import { loadSpell } from "../utils/spell";

interface EditorContextTypes {
  editor: TiptapEditor | null;
}

const EditorContext = createContext<EditorContextTypes>({ editor: null });
export const useEditorContext = () => useContext(EditorContext);

export const EditorProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  // warm up dictionary (optional)
  useEffect(() => {
    loadSpell().catch(() => {});
  }, []);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({ heading: false, underline: false, link: false }),
      Heading.configure({ levels: [1, 2, 3, 4, 5] }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Underline,
      Highlight,
      Superscript,
      Subscript,
      Link.configure({
        openOnClick: true,
        autolink: true,
        HTMLAttributes: {
          class: "text-blue-500 underline hover:text-blue-600",
        },
      }),
      Image,
      TaskList,
      TaskItem.configure({ nested: true }),
      Placeholder.configure({
        placeholder: "Start typing here...",
        showOnlyWhenEditable: true,
        showOnlyCurrent: false,
      }),
      Spellcheck,
    ],
    content: "",
    editorProps: {
      attributes: {
        spellcheck: "false", // let our highlighter show, disable native squiggles
        autocorrect: "off",
        autocapitalize: "sentences",
        class: "ProseMirror",
      },
    },
  });

  return (
    <EditorContext.Provider value={{ editor }}>
      {children}
    </EditorContext.Provider>
  );
};
