import { useState } from "react";
import { Popover, PopoverTrigger, PopoverContent } from "../ui/popover";
import { Tooltip, TooltipTrigger, TooltipContent } from "../ui/tooltip";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Link as LinkIcon } from "lucide-react";

type LinkPopoverProps = {
  editor: any;
};

const baseBtn =
  "w-9 h-9 flex items-center justify-center rounded-xl transition-colors duration-200 " +
  "bg-secondary text-foreground hover:bg-accent/70 focus-visible:outline-none " +
  "focus-visible:ring-1 focus-visible:ring-ring";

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

  const isActive = editor.isActive("link");

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              size="sm"
              onClick={open}
              className={`${baseBtn} ${
                isActive ? "text-blue-600 dark:text-blue-400" : ""
              }`}
            >
              <LinkIcon size={16} />
            </Button>
          </PopoverTrigger>
          <PopoverContent
            align="start"
            side="bottom"
            className="w-72 p-4 bg-popover text-popover-foreground border border-border rounded-xl shadow-md flex flex-col gap-2 z-[999]"
          >
            <Input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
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
      <TooltipContent className="bg-popover text-popover-foreground border border-border text-xs px-2 py-1 rounded shadow-md">
        Insert Link
      </TooltipContent>
    </Tooltip>
  );
}
