import { EditorProvider } from "./context/EditorContext";
import Toolbar from "./components/Toolbar";
import Editor from "./components/Editor";
import { TooltipProvider } from "@radix-ui/react-tooltip";

function App() {
  return (
    <EditorProvider>
      {/* ✅ Single global TooltipProvider here */}
      <TooltipProvider delayDuration={200}>
        <div
          className="flex flex-col h-screen"
          style={{ backgroundColor: "#0E0E11" }}
        >
          <Toolbar />
          <Editor />
        </div>
      </TooltipProvider>
    </EditorProvider>
  );
}

export default App;
