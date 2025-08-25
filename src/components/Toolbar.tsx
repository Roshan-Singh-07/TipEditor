import React, { useEffect, useState } from "react";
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

const Toolbar = () => {
  const { editor } = useEditorContext();
  if (!editor) return null;

  const [, setTick] = useState(0);
  useEffect(() => {
    if (!editor) return;
    const rerender = () => setTick((t) => t + 1);
    editor.on("selectionUpdate", rerender);
    editor.on("transaction", rerender);
    editor.on("update", rerender);
    return () => {
      editor.off("selectionUpdate", rerender);
      editor.off("transaction", rerender);
      editor.off("update", rerender);
    };
  }, [editor]);

  const renderButton = (
    Icon: React.ElementType,
    command: () => void,
    isActive: boolean,
    label: string
  ) => (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          onClick={command}
          className="w-9 h-9 flex items-center justify-center rounded-xl transition-colors duration-200 bg-gray-800 hover:bg-gray-700"
          size="sm"
        >
          <Icon
            size={16}
            className={isActive ? "text-blue-500" : "text-white"}
          />
        </Button>
      </TooltipTrigger>
      <TooltipContent
        side="top"
        className="bg-gray-900 text-white text-xs px-2 py-1 rounded shadow-md"
      >
        {label}
      </TooltipContent>
    </Tooltip>
  );

  const isAnyHeadingActive = editor.isActive("heading");
  const isAnyListActive =
    editor.isActive("bulletList") ||
    editor.isActive("orderedList") ||
    editor.isActive("taskList");

  return (
    <div
      className="flex justify-center flex-wrap items-center gap-2 text-white p-3"
      style={{
        backgroundColor: "#0c0c0eff",
        borderBottom: "2px solid #0f0f2cff",
        position: "relative",
        zIndex: 10,
      }}
    >
      <div className="flex gap-2 border-r px-3">
        {renderButton(
          Undo,
          () => editor.chain().focus().undo().run(),
          false,
          "Undo"
        )}
        {renderButton(
          Redo,
          () => editor.chain().focus().redo().run(),
          false,
          "Redo"
        )}
      </div>

      <div className="flex gap-2 border-r px-3 items-center">
        <Tooltip>
          <TooltipTrigger asChild>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="w-9 h-9 flex items-center justify-center rounded-xl transition-colors duration-200 bg-gray-800 hover:bg-gray-700">
                  <Heading
                    size={18}
                    className={
                      isAnyHeadingActive ? "text-blue-500" : "text-white"
                    }
                  />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-gray-900 text-white">
                {([1, 2, 3, 4, 5] as Level[]).map((level) => {
                  const active = editor.isActive("heading", { level });
                  return (
                    <DropdownMenuItem
                      key={level}
                      onClick={() =>
                        editor.chain().focus().toggleHeading({ level }).run()
                      }
                      className="cursor-pointer"
                    >
                      <span className={active ? "text-blue-500" : "text-white"}>
                        H{level}
                      </span>
                    </DropdownMenuItem>
                  );
                })}
              </DropdownMenuContent>
            </DropdownMenu>
          </TooltipTrigger>
          <TooltipContent
            side="top"
            className="bg-gray-900 text-white text-xs px-2 py-1 rounded shadow-md"
          >
            Headings
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="w-9 h-9 flex items-center justify-center rounded-xl transition-colors duration-200 bg-gray-800 hover:bg-gray-700">
                  <List
                    size={18}
                    className={isAnyListActive ? "text-blue-500" : "text-white"}
                  />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-gray-900 text-white">
                <DropdownMenuItem
                  onClick={() =>
                    editor.chain().focus().toggleBulletList().run()
                  }
                  className="cursor-pointer"
                >
                  <List
                    size={16}
                    className={`mr-2 ${
                      editor.isActive("bulletList")
                        ? "text-blue-500"
                        : "text-white"
                    }`}
                  />
                  <span
                    className={
                      editor.isActive("bulletList")
                        ? "text-blue-500"
                        : "text-white"
                    }
                  >
                    Bullet List
                  </span>
                </DropdownMenuItem>

                <DropdownMenuItem
                  onClick={() =>
                    editor.chain().focus().toggleOrderedList().run()
                  }
                  className="cursor-pointer"
                >
                  <ListOrdered
                    size={16}
                    className={`mr-2 ${
                      editor.isActive("orderedList")
                        ? "text-blue-500"
                        : "text-white"
                    }`}
                  />
                  <span
                    className={
                      editor.isActive("orderedList")
                        ? "text-blue-500"
                        : "text-white"
                    }
                  >
                    Ordered List
                  </span>
                </DropdownMenuItem>

                <DropdownMenuItem
                  onClick={() => editor.chain().focus().toggleTaskList().run()}
                  className="cursor-pointer"
                >
                  <ListTodo
                    size={16}
                    className={`mr-2 ${
                      editor.isActive("taskList")
                        ? "text-blue-500"
                        : "text-white"
                    }`}
                  />
                  <span
                    className={
                      editor.isActive("taskList")
                        ? "text-blue-500"
                        : "text-white"
                    }
                  >
                    Task List
                  </span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </TooltipTrigger>
          <TooltipContent
            side="top"
            className="bg-gray-900 text-white text-xs px-2 py-1 rounded shadow-md"
          >
            Lists
          </TooltipContent>
        </Tooltip>

        {renderButton(
          Quote,
          () => editor.chain().focus().toggleBlockquote().run(),
          editor.isActive("blockquote"),
          "Blockquote"
        )}
        {renderButton(
          Code2,
          () => editor.chain().focus().toggleCodeBlock().run(),
          editor.isActive("codeBlock"),
          "Code Block"
        )}
      </div>

      <div className="flex gap-2 border-r px-3">
        {renderButton(
          Bold,
          () => editor.chain().focus().toggleBold().run(),
          editor.isActive("bold"),
          "Bold"
        )}
        {renderButton(
          Italic,
          () => editor.chain().focus().toggleItalic().run(),
          editor.isActive("italic"),
          "Italic"
        )}
        {renderButton(
          Strikethrough,
          () => editor.chain().focus().toggleStrike().run(),
          editor.isActive("strike"),
          "Strikethrough"
        )}
        {renderButton(
          Code,
          () => editor.chain().focus().toggleCode().run(),
          editor.isActive("code"),
          "Inline Code"
        )}
        {renderButton(
          Underline,
          () => editor.chain().focus().toggleUnderline().run(),
          editor.isActive("underline"),
          "Underline"
        )}
        {renderButton(
          Highlighter,
          () => editor.chain().focus().toggleHighlight().run(),
          editor.isActive("highlight"),
          "Highlight"
        )}
        <LinkPopover editor={editor} />
      </div>

      <div className="flex gap-2 border-r px-3">
        {renderButton(
          Superscript,
          () => editor.chain().focus().toggleSuperscript().run(),
          editor.isActive("superscript"),
          "Superscript"
        )}
        {renderButton(
          Subscript,
          () => editor.chain().focus().toggleSubscript().run(),
          editor.isActive("subscript"),
          "Subscript"
        )}
      </div>

      <div className="flex gap-2 border-r px-3">
        {renderButton(
          AlignLeft,
          () => editor.chain().focus().setTextAlign("left").run(),
          editor.isActive({ textAlign: "left" }),
          "Align Left"
        )}
        {renderButton(
          AlignCenter,
          () => editor.chain().focus().setTextAlign("center").run(),
          editor.isActive({ textAlign: "center" }),
          "Align Center"
        )}
        {renderButton(
          AlignRight,
          () => editor.chain().focus().setTextAlign("right").run(),
          editor.isActive({ textAlign: "right" }),
          "Align Right"
        )}
        {renderButton(
          AlignJustify,
          () => editor.chain().focus().setTextAlign("justify").run(),
          editor.isActive({ textAlign: "justify" }),
          "Align Justify"
        )}
      </div>

      <ImagePopover editor={editor} />
    </div>
  );
};

export default Toolbar;
