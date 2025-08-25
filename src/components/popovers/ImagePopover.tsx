import { useRef } from "react";
import { Button } from "../ui/button";
import { Popover, PopoverTrigger, PopoverContent } from "../ui/popover";
import { Tooltip, TooltipTrigger, TooltipContent } from "../ui/tooltip";
import { Image as ImageIcon } from "lucide-react";

export function ImagePopover({ editor }: { editor: any }) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const src = URL.createObjectURL(file); // ✅ local preview
    editor.chain().focus().setImage({ src }).run();
    e.target.value = ""; // reset
  };

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              size="sm"
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-gray-800 hover:bg-gray-700 hover:text-white transition-colors"
              onClick={() => fileInputRef.current?.click()}
            >
              <ImageIcon size={16} />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-48 bg-gray-900 text-white p-3 rounded-xl">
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
        className="bg-gray-900 text-white text-xs px-2 py-1 rounded shadow-md"
      >
        Insert Image
      </TooltipContent>
    </Tooltip>
  );
}
