import { EditorContent } from "@tiptap/react";
import { useEditorContext } from "../context/EditorContext";
import { SpellTooltip } from "./popovers/SpellTooltip";

const Editor = () => {
  const { editor } = useEditorContext();

  if (!editor) return null;

  return (
    <div className="min-h-[100] overflow-auto p-8">
      <div
        className="
          min-h-[80] 
          w-full max-w-3xl p-8 rounded-lg shadow-lg mx-auto
          bg-card text-card-foreground border
          dark:bg-card dark:text-card-foreground
        "
        style={{
          position: "relative",
          zIndex: 10,
        }}
      >
        <EditorContent
          editor={editor}
          className="min-h-[85vh] focus:outline-none"
          style={{ paddingBottom: "4rem" }}
        />
        <SpellTooltip editor={editor} />
      </div>
    </div>
  );
};

export default Editor;
