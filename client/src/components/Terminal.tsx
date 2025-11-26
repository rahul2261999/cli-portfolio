import { useState, useEffect, useRef } from "react";
import { executeCommand, type CommandOutput } from "@/lib/commandRegistry";
import { terminalData } from "@/lib/terminalData";

interface HistoryEntry {
  command: string;
  outputs: CommandOutput[];
  timestamp: number;
}

export default function Terminal() {
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [currentInput, setCurrentInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showBootSequence, setShowBootSequence] = useState(true);
  const [bootText, setBootText] = useState("");
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bootMessage = `${terminalData.name}\n${terminalData.title}`;
    let index = 0;
    
    const typeBootSequence = () => {
      if (index < bootMessage.length) {
        setBootText(bootMessage.slice(0, index + 1));
        index++;
        setTimeout(typeBootSequence, 50);
      } else {
        setTimeout(() => {
          setShowBootSequence(false);
          inputRef.current?.focus();
        }, 800);
      }
    };

    typeBootSequence();
  }, []);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history, bootText]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!currentInput.trim() || isTyping) return;

    setIsTyping(true);
    
    const { outputs, shouldClear } = executeCommand(currentInput);

    if (shouldClear) {
      setHistory([]);
      setCurrentInput("");
      setIsTyping(false);
      inputRef.current?.focus();
      return;
    }

    const newEntry: HistoryEntry = {
      command: currentInput,
      outputs,
      timestamp: Date.now()
    };

    setTimeout(() => {
      setHistory(prev => [...prev, newEntry]);
      setCurrentInput("");
      setIsTyping(false);
      inputRef.current?.focus();
    }, 100);
  };

  const handleTerminalClick = () => {
    inputRef.current?.focus();
  };

  if (showBootSequence) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-5xl">
          <div className="bg-card rounded-md border border-card-border overflow-hidden">
            <div className="h-8 bg-card-border/30 flex items-center px-4 gap-2">
              <div className="w-3 h-3 rounded-full bg-destructive" />
              <div className="w-3 h-3 rounded-full bg-accent" />
              <div className="w-3 h-3 rounded-full bg-primary" />
            </div>
            <div className="p-6 min-h-[400px] flex items-center">
              <pre className="text-foreground text-base md:text-lg leading-relaxed whitespace-pre-wrap">
                {bootText}
                <span className="cursor-blink inline-block w-2 h-5 bg-foreground ml-1 align-middle" />
              </pre>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-2 md:p-4">
      <div className="w-full max-w-5xl">
        <div className="bg-card rounded-md border border-card-border overflow-hidden flex flex-col" style={{ height: "85vh" }}>
          <div className="h-8 bg-card-border/30 flex items-center px-4 gap-2 flex-shrink-0">
            <div className="w-3 h-3 rounded-full bg-destructive" data-testid="button-window-close" />
            <div className="w-3 h-3 rounded-full bg-accent" data-testid="button-window-minimize" />
            <div className="w-3 h-3 rounded-full bg-primary" data-testid="button-window-maximize" />
            <span className="ml-4 text-sm text-muted-foreground">{terminalData.username}@portfolio</span>
          </div>
          
          <div 
            ref={terminalRef}
            className="flex-1 overflow-auto p-4 md:p-6 cursor-text"
            onClick={handleTerminalClick}
            data-testid="terminal-output"
          >
            {history.map((entry, entryIndex) => (
              <div key={entry.timestamp} className="mb-4">
                <div className="flex items-start gap-2 text-sm md:text-base">
                  <span className="text-terminal-username font-bold">{terminalData.username}@portfolio</span>
                  <span className="text-muted-foreground">:</span>
                  <span className="text-terminal-cyan">~</span>
                  <span className="text-terminal-amber">$</span>
                  <span className="text-foreground" data-testid={`command-${entryIndex}`}>{entry.command}</span>
                </div>
                
                {entry.outputs.length > 0 && (
                  <div className="mt-2 space-y-1 text-sm md:text-base leading-relaxed">
                    {entry.outputs.map((output, outputIndex) => {
                      if (output.type === "link") {
                        return (
                          <div key={outputIndex}>
                            <a
                              href={output.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-terminal-cyan hover:underline"
                              data-testid={`link-${output.href}`}
                            >
                              {output.content}
                            </a>
                          </div>
                        );
                      }
                      
                      if (output.type === "error") {
                        return (
                          <div key={outputIndex} className="text-destructive" data-testid="text-error">
                            {output.content}
                          </div>
                        );
                      }
                      
                      return (
                        <div key={outputIndex} className="whitespace-pre-wrap" data-testid={`output-${entryIndex}-${outputIndex}`}>
                          {output.content}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
            
            <div ref={terminalEndRef} />
          </div>

          <div className="border-t border-card-border p-4 md:p-6 flex-shrink-0">
            <form onSubmit={handleSubmit} className="flex items-center gap-2 text-sm md:text-base">
              <span className="text-terminal-username font-bold">{terminalData.username}@portfolio</span>
              <span className="text-muted-foreground">:</span>
              <span className="text-terminal-cyan">~</span>
              <span className="text-terminal-amber">$</span>
              <input
                ref={inputRef}
                type="text"
                value={currentInput}
                onChange={(e) => setCurrentInput(e.target.value)}
                className="flex-1 bg-transparent outline-none text-foreground caret-foreground"
                disabled={isTyping}
                autoFocus
                spellCheck={false}
                autoComplete="off"
                data-testid="input-command"
              />
              <span className="cursor-blink inline-block w-2 h-5 bg-foreground" />
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
