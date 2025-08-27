import { useEffect, useState } from "react";
import { EditorProvider } from "./context/EditorContext";
import Toolbar from "./components/Toolbar";
import Editor from "./components/Editor";
import { TooltipProvider } from "@radix-ui/react-tooltip";
import { Sun, Moon } from "lucide-react";

function App() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(theme);
  }, [theme]);

  return (
    <EditorProvider>
      <TooltipProvider delayDuration={200}>
        <div className="relative flex flex-col h-screen bg-background text-foreground">
          {/* Theme Toggle */}
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="absolute top-4 right-4 z-50 
              p-2 rounded-full shadow-md 
              bg-primary text-primary-foreground 
              hover:opacity-80 transition"
          >
            {theme === "dark" ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>

          <Toolbar />
          <Editor />
        </div>
      </TooltipProvider>
    </EditorProvider>
  );
}

export default App;
