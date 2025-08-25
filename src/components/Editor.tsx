import { EditorContent } from "@tiptap/react";
import { useEditorContext } from "../context/EditorContext";
import { SpellTooltip } from "./popovers/SpellTooltip";

const Editor = () => {
  const { editor } = useEditorContext();

  if (!editor) return null;

  return (
    <div className="min-h-[100] overflow-auto p-8">
      <div
        className="min-h-[80] text-white w-full max-w-3xl p-8 rounded-lg shadow-lg mx-auto"
        style={{
          backgroundColor: "#0c0c0eff",
          border: "1px solid #0f0f2cff",
          position: "relative",
          zIndex: 10,
        }}
      >
        <EditorContent
          editor={editor}
          className="min-h-[85vh] focus:outline-none focus:outline-non"
          style={{ paddingBottom: "4rem" }}
        />
        <SpellTooltip editor={editor} />
      </div>
    </div>
  );
};

export default Editor;
