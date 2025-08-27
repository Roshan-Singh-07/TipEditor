import { useRef } from "react";
import { Button } from "../ui/button";
import { Popover, PopoverTrigger, PopoverContent } from "../ui/popover";
import { Tooltip, TooltipTrigger, TooltipContent } from "../ui/tooltip";
import { Image as ImageIcon } from "lucide-react";
import type { Editor } from "@tiptap/react";

type ImagePopoverProps = {
  editor: Editor;
};

export function ImagePopover({ editor }: ImagePopoverProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const src = URL.createObjectURL(file);
    editor.chain().focus().setImage({ src }).run();
    e.target.value = "";
  };

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              size="sm"
              onClick={() => fileInputRef.current?.click()}
              className="
                w-9 h-9 flex items-center justify-center rounded-xl
                transition-colors duration-200
                bg-secondary hover:bg-accent
              "
            >
              <ImageIcon size={16} className="text-foreground" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-48 bg-popover text-popover-foreground border border-border p-3 rounded-xl">
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="text-sm"
            />
          </PopoverContent>
        </Popover>
      </TooltipTrigger>
      <TooltipContent
        side="top"
        className="bg-popover text-popover-foreground text-xs px-2 py-1 rounded shadow-md"
      >
        Insert Image
      </TooltipContent>
    </Tooltip>
  );
}
