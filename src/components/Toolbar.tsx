import React, { memo, useCallback, useEffect, useState } from "react";
import { useEditorContext } from "../context/EditorContext";
import { Button } from "./ui/button";
import type { Level } from "@tiptap/extension-heading";
import { LinkPopover } from "./popovers/LinkPopover";
import { ImagePopover } from "./popovers/ImagePopover";
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  Bold,
  Code,
  Code2,
  Highlighter,
  Italic,
  List,
  ListOrdered,
  ListTodo,
  Heading,
  Quote,
  Redo,
  Strikethrough,
  Subscript,
  Superscript,
  Underline,
  Undo,
} from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";
import { Editor } from "@tiptap/react";

// Reusable class for all toolbar buttons (consistent look)
const baseBtn =
  "w-9 h-9 flex items-center justify-center rounded-xl transition-colors duration-200 " +
  "bg-secondary text-foreground hover:bg-accent/70 focus-visible:outline-none " +
  "focus-visible:ring-1 focus-visible:ring-ring";

// ✅ Single toolbar button (memoized)
const ToolbarButton = memo(
  ({
    Icon,
    command,
    isActive,
    label,
  }: {
    Icon: React.ElementType;
    command: () => void;
    isActive: boolean;
    label: string;
  }) => (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          onClick={command}
          size="sm"
          aria-pressed={isActive}
          className={`${baseBtn} ${
            isActive ? "text-blue-600 dark:text-blue-400" : ""
          }`}
        >
          <Icon size={16} />
        </Button>
      </TooltipTrigger>
      <TooltipContent className="bg-popover text-popover-foreground border border-border text-xs px-2 py-1 rounded shadow-md">
        {label}
      </TooltipContent>
    </Tooltip>
  )
);

ToolbarButton.displayName = "ToolbarButton";

// ✅ Toolbar container (memoized)
const Toolbar = memo(() => {
  const { editor } = useEditorContext();
  const [, setRenderTrigger] = useState(0);

  // 👇 subscribe to editor transactions to force re-render on state changes
  useEffect(() => {
    if (!editor) return;

    const handler = () => {
      setRenderTrigger((x) => x + 1); // force re-render
    };

    editor.on("transaction", handler);
    return () => {
      editor.off("transaction", handler);
    };
  }, [editor]);

  if (!editor) return null;

  const runCommand = useCallback(
    (cb: (editor: Editor) => void) => () => {
      if (!editor) return;
      cb(editor);
    },
    [editor]
  );

  const isAnyHeadingActive = editor.isActive("heading");
  const isAnyListActive =
    editor.isActive("bulletList") ||
    editor.isActive("orderedList") ||
    editor.isActive("taskList");

  return (
    <div
      className="
        flex justify-center flex-wrap items-center gap-2
        p-3 bg-card text-card-foreground border-b border-border
        relative z-10
      "
    >
      {/* Undo / Redo */}
      <div className="flex gap-2 border-r border-border px-3">
        <ToolbarButton
          Icon={Undo}
          command={runCommand((e) => e.chain().focus().undo().run())}
          isActive={false}
          label="Undo"
        />
        <ToolbarButton
          Icon={Redo}
          command={runCommand((e) => e.chain().focus().redo().run())}
          isActive={false}
          label="Redo"
        />
      </div>

      {/* Headings + Lists */}
      <div className="flex gap-2 border-r border-border px-3 items-center">
        {/* Headings Dropdown */}
        <Tooltip>
          <TooltipTrigger asChild>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  className={`${baseBtn} ${
                    isAnyHeadingActive ? "text-blue-600 dark:text-blue-400" : ""
                  }`}
                  size="sm"
                >
                  <Heading size={18} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-popover text-popover-foreground border border-border">
                {([1, 2, 3, 4, 5] as Level[]).map((level) => {
                  const active = editor.isActive("heading", { level });
                  return (
                    <DropdownMenuItem
                      key={level}
                      onClick={runCommand((e) =>
                        e.chain().focus().toggleHeading({ level }).run()
                      )}
                      className="cursor-pointer"
                    >
                      <span
                        className={
                          active ? "text-blue-600 dark:text-blue-400" : ""
                        }
                      >
                        H{level}
                      </span>
                    </DropdownMenuItem>
                  );
                })}
              </DropdownMenuContent>
            </DropdownMenu>
          </TooltipTrigger>
          <TooltipContent className="bg-popover text-popover-foreground border border-border text-xs px-2 py-1 rounded shadow-md">
            Headings
          </TooltipContent>
        </Tooltip>

        {/* Lists Dropdown */}
        <Tooltip>
          <TooltipTrigger asChild>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  className={`${baseBtn} ${
                    isAnyListActive ? "text-blue-600 dark:text-blue-400" : ""
                  }`}
                  size="sm"
                >
                  <List size={18} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-popover text-popover-foreground border border-border">
                <DropdownMenuItem
                  onClick={runCommand((e) =>
                    e.chain().focus().toggleBulletList().run()
                  )}
                  className="cursor-pointer"
                >
                  <List
                    size={16}
                    className={`mr-2 ${
                      editor.isActive("bulletList")
                        ? "text-blue-600 dark:text-blue-400"
                        : ""
                    }`}
                  />
                  <span
                    className={
                      editor.isActive("bulletList")
                        ? "text-blue-600 dark:text-blue-400"
                        : ""
                    }
                  >
                    Bullet List
                  </span>
                </DropdownMenuItem>

                <DropdownMenuItem
                  onClick={runCommand((e) =>
                    e.chain().focus().toggleOrderedList().run()
                  )}
                  className="cursor-pointer"
                >
                  <ListOrdered
                    size={16}
                    className={`mr-2 ${
                      editor.isActive("orderedList")
                        ? "text-blue-600 dark:text-blue-400"
                        : ""
                    }`}
                  />
                  <span
                    className={
                      editor.isActive("orderedList")
                        ? "text-blue-600 dark:text-blue-400"
                        : ""
                    }
                  >
                    Ordered List
                  </span>
                </DropdownMenuItem>

                <DropdownMenuItem
                  onClick={runCommand((e) =>
                    e.chain().focus().toggleTaskList().run()
                  )}
                  className="cursor-pointer"
                >
                  <ListTodo
                    size={16}
                    className={`mr-2 ${
                      editor.isActive("taskList")
                        ? "text-blue-600 dark:text-blue-400"
                        : ""
                    }`}
                  />
                  <span
                    className={
                      editor.isActive("taskList")
                        ? "text-blue-600 dark:text-blue-400"
                        : ""
                    }
                  >
                    Task List
                  </span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </TooltipTrigger>
          <TooltipContent className="bg-popover text-popover-foreground border border-border text-xs px-2 py-1 rounded shadow-md">
            Lists
          </TooltipContent>
        </Tooltip>

        <ToolbarButton
          Icon={Quote}
          command={runCommand((e) =>
            e.chain().focus().toggleBlockquote().run()
          )}
          isActive={editor.isActive("blockquote")}
          label="Blockquote"
        />
        <ToolbarButton
          Icon={Code2}
          command={runCommand((e) => e.chain().focus().toggleCodeBlock().run())}
          isActive={editor.isActive("codeBlock")}
          label="Code Block"
        />
      </div>

      {/* Inline formatting */}
      <div className="flex gap-2 border-r border-border px-3">
        <ToolbarButton
          Icon={Bold}
          command={runCommand((e) => e.chain().focus().toggleBold().run())}
          isActive={editor.isActive("bold")}
          label="Bold"
        />
        <ToolbarButton
          Icon={Italic}
          command={runCommand((e) => e.chain().focus().toggleItalic().run())}
          isActive={editor.isActive("italic")}
          label="Italic"
        />
        <ToolbarButton
          Icon={Strikethrough}
          command={runCommand((e) => e.chain().focus().toggleStrike().run())}
          isActive={editor.isActive("strike")}
          label="Strikethrough"
        />
        <ToolbarButton
          Icon={Code}
          command={runCommand((e) => e.chain().focus().toggleCode().run())}
          isActive={editor.isActive("code")}
          label="Inline Code"
        />
        <ToolbarButton
          Icon={Underline}
          command={runCommand((e) => e.chain().focus().toggleUnderline().run())}
          isActive={editor.isActive("underline")}
          label="Underline"
        />
        <ToolbarButton
          Icon={Highlighter}
          command={runCommand((e) => e.chain().focus().toggleHighlight().run())}
          isActive={editor.isActive("highlight")}
          label="Highlight"
        />
        <LinkPopover editor={editor} />
      </div>

      {/* Sub/Superscript */}
      <div className="flex gap-2 border-r border-border px-3">
        <ToolbarButton
          Icon={Superscript}
          command={runCommand((e) =>
            e.chain().focus().toggleSuperscript().run()
          )}
          isActive={editor.isActive("superscript")}
          label="Superscript"
        />
        <ToolbarButton
          Icon={Subscript}
          command={runCommand((e) => e.chain().focus().toggleSubscript().run())}
          isActive={editor.isActive("subscript")}
          label="Subscript"
        />
      </div>

      {/* Alignments */}
      <div className="flex gap-2 border-r border-border px-3">
        <ToolbarButton
          Icon={AlignLeft}
          command={runCommand((e) =>
            e.chain().focus().setTextAlign("left").run()
          )}
          isActive={editor.isActive({ textAlign: "left" })}
          label="Align Left"
        />
        <ToolbarButton
          Icon={AlignCenter}
          command={runCommand((e) =>
            e.chain().focus().setTextAlign("center").run()
          )}
          isActive={editor.isActive({ textAlign: "center" })}
          label="Align Center"
        />
        <ToolbarButton
          Icon={AlignRight}
          command={runCommand((e) =>
            e.chain().focus().setTextAlign("right").run()
          )}
          isActive={editor.isActive({ textAlign: "right" })}
          label="Align Right"
        />
        <ToolbarButton
          Icon={AlignJustify}
          command={runCommand((e) =>
            e.chain().focus().setTextAlign("justify").run()
          )}
          isActive={editor.isActive({ textAlign: "justify" })}
          label="Align Justify"
        />
      </div>

      {/* Images */}
      <ImagePopover editor={editor} />
    </div>
  );
});

Toolbar.displayName = "Toolbar";

export default Toolbar;
