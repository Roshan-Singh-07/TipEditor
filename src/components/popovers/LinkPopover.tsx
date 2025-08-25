import { useState } from "react";
import { Popover, PopoverTrigger, PopoverContent } from "../ui/popover";
import { Tooltip, TooltipTrigger, TooltipContent } from "../ui/tooltip";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Link as LinkIcon } from "lucide-react";

type LinkPopoverProps = {
  editor: any;
};

export function LinkPopover({ editor }: LinkPopoverProps) {
  const [url, setUrl] = useState("");

  const open = () => {
    const previousUrl = editor.getAttributes("link").href || "";
    setUrl(previousUrl);
  };

  const applyLink = () => {
    if (!url) {
      editor.chain().focus().unsetLink().run();
    } else {
      editor
        .chain()
        .focus()
        .extendMarkRange("link")
        .setLink({ href: url })
        .run();
    }
  };

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              className={`w-9 h-9 flex items-center justify-center rounded-xl transition-colors duration-200 ${
                editor.isActive("link")
                  ? "bg-blue-600"
                  : "bg-gray-800 hover:bg-gray-700"
              }`}
              size="sm"
              onClick={open}
            >
              <LinkIcon size={16} />
            </Button>
          </PopoverTrigger>
          <PopoverContent
            align="start"
            side="bottom"
            className="w-72 p-4 bg-gray-700 text-white rounded-xl shadow-md flex flex-col gap-2 z-[999]"
          >
            <Input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Enter URL"
            />
            <div className="flex justify-end gap-2">
              <Button
                variant="destructive"
                size="sm"
                onClick={() => editor.chain().focus().unsetLink().run()}
              >
                Remove
              </Button>
              <Button variant="default" size="sm" onClick={applyLink}>
                Apply
              </Button>
            </div>
          </PopoverContent>
        </Popover>
      </TooltipTrigger>
      <TooltipContent
        side="top"
        className="bg-gray-900 text-white text-xs px-2 py-1 rounded shadow-md"
      >
        Insert Link
      </TooltipContent>
    </Tooltip>
  );
}
