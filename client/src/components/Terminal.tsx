import { useState, useEffect, useRef, useCallback } from "react";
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
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, []);

  useEffect(() => {
    const bootMessage = `
 ____        _           _   ____        _       _ 
|  _ \\ __ _| |__  _   _| | / ___|  __ _(_)_ __ (_)
| |_) / _\` | '_ \\| | | | | \\___ \\ / _\` | | '_ \\| |
|  _ < (_| | | | | |_| | |  ___) | (_| | | | | | |
|_| \\_\\__,_|_| |_|\\__,_|_| |____/ \\__,_|_|_| |_|_|

${terminalData.title} | ${terminalData.location}

Type 'help' to see available commands.`;
    
    let index = 0;
    
    const typeBootSequence = () => {
      if (index < bootMessage.length) {
        setBootText(bootMessage.slice(0, index + 1));
        index++;
        setTimeout(typeBootSequence, 8);
      } else {
        setTimeout(() => {
          setShowBootSequence(false);
          inputRef.current?.focus();
        }, 500);
      }
    };

    setTimeout(typeBootSequence, 300);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [history, bootText, scrollToBottom]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isTyping) return;

    const trimmedInput = currentInput.trim();
    
    if (trimmedInput) {
      setCommandHistory(prev => [...prev, trimmedInput]);
      setHistoryIndex(-1);
    }

    setIsTyping(true);
    
    const { outputs, shouldClear } = executeCommand(currentInput);

    if (shouldClear) {
      setHistory([]);
      setCurrentInput("");
      setIsTyping(false);
      setTimeout(() => inputRef.current?.focus(), 0);
      return;
    }

    const newEntry: HistoryEntry = {
      command: currentInput,
      outputs,
      timestamp: Date.now()
    };

    setHistory(prev => [...prev, newEntry]);
    setCurrentInput("");
    setIsTyping(false);
    setTimeout(() => {
      inputRef.current?.focus();
      scrollToBottom();
    }, 0);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = historyIndex < commandHistory.length - 1 ? historyIndex + 1 : historyIndex;
        setHistoryIndex(newIndex);
        setCurrentInput(commandHistory[commandHistory.length - 1 - newIndex] || "");
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setCurrentInput(commandHistory[commandHistory.length - 1 - newIndex] || "");
      } else {
        setHistoryIndex(-1);
        setCurrentInput("");
      }
    }
  };

  const handleTerminalClick = () => {
    inputRef.current?.focus();
  };

  const Prompt = ({ showCursor = false }: { showCursor?: boolean }) => (
    <span className="inline-flex items-center flex-wrap">
      <span className="text-terminal-green font-bold">{terminalData.username}</span>
      <span className="text-muted-foreground">@</span>
      <span className="text-terminal-cyan font-bold">portfolio</span>
      <span className="text-muted-foreground">:</span>
      <span className="text-terminal-amber">~</span>
      <span className="text-white/90 ml-1">$</span>
      {showCursor && <span className="cursor-blink inline-block w-2.5 h-5 bg-terminal-green ml-1" />}
    </span>
  );

  if (showBootSequence) {
    return (
      <div 
        className="min-h-screen w-full bg-background p-4 md:p-8 overflow-hidden"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <div className="max-w-6xl mx-auto">
          <pre className="text-terminal-green text-xs sm:text-sm md:text-base leading-tight whitespace-pre font-mono">
            {bootText}
            <span className="cursor-blink inline-block w-2.5 h-5 bg-terminal-green ml-0.5 align-middle" />
          </pre>
        </div>
      </div>
    );
  }

  return (
    <div 
      ref={terminalRef}
      className="min-h-screen w-full bg-background p-4 md:p-8 overflow-y-auto cursor-text"
      onClick={handleTerminalClick}
      style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      data-testid="terminal-output"
    >
      <style>{`
        div::-webkit-scrollbar { display: none; }
      `}</style>
      
      <div className="max-w-6xl mx-auto space-y-4">
        <div className="mb-6">
          <pre className="text-terminal-green text-xs sm:text-sm leading-tight whitespace-pre font-mono opacity-60">
{` ____        _           _   ____        _       _ 
|  _ \\ __ _| |__  _   _| | / ___|  __ _(_)_ __ (_)
| |_) / _\` | '_ \\| | | | | \\___ \\ / _\` | | '_ \\| |
|  _ < (_| | | | | |_| | |  ___) | (_| | | | | | |
|_| \\_\\__,_|_| |_|\\__,_|_| |____/ \\__,_|_|_| |_|_|`}
          </pre>
          <p className="text-muted-foreground text-sm mt-2">
            {terminalData.title} | {terminalData.location}
          </p>
          <p className="text-foreground/80 text-sm mt-1">
            Type <span className="text-terminal-amber">'help'</span> to see available commands.
          </p>
          <div className="mt-4 h-px bg-gradient-to-r from-terminal-green/50 via-terminal-cyan/30 to-transparent" />
        </div>

        {history.map((entry, entryIndex) => (
          <div key={entry.timestamp} className="space-y-2">
            <div className="flex items-start gap-2 text-sm md:text-base flex-wrap">
              <Prompt />
              <span className="text-foreground ml-2" data-testid={`command-${entryIndex}`}>{entry.command}</span>
            </div>
            
            {entry.outputs.length > 0 && (
              <div className="pl-0 md:pl-2 space-y-1 text-sm md:text-base leading-relaxed">
                {entry.outputs.map((output, outputIndex) => {
                  if (output.type === "header") {
                    return (
                      <div key={outputIndex} className="text-terminal-amber font-bold tracking-wider text-base md:text-lg mt-1">
                        {output.content}
                      </div>
                    );
                  }
                  
                  if (output.type === "divider") {
                    return (
                      <div key={outputIndex} className="h-px bg-gradient-to-r from-terminal-amber/50 via-terminal-green/30 to-transparent w-64 my-1" />
                    );
                  }
                  
                  if (output.type === "link") {
                    return (
                      <div key={outputIndex} className="group">
                        <a
                          href={output.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-terminal-cyan hover:text-terminal-cyan/80 hover:underline underline-offset-2 transition-colors"
                          data-testid={`link-${output.href}`}
                        >
                          {output.content}
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity ml-2 text-xs">
                            [opens in new tab]
                          </span>
                        </a>
                      </div>
                    );
                  }
                  
                  if (output.type === "error") {
                    return (
                      <div key={outputIndex} className="text-destructive flex items-center gap-2" data-testid="text-error">
                        <span className="text-destructive/80">{'>'}</span>
                        {output.content}
                      </div>
                    );
                  }
                  
                  return (
                    <div 
                      key={outputIndex} 
                      className="whitespace-pre-wrap text-foreground/90" 
                      data-testid={`output-${entryIndex}-${outputIndex}`}
                    >
                      {output.content}
                    </div>
                  );
                })}
              </div>
            )}
            
            {entry.outputs.length > 0 && (
              <div className="h-px bg-gradient-to-r from-border/30 to-transparent mt-3" />
            )}
          </div>
        ))}
        
        <form onSubmit={handleSubmit} className="flex items-center gap-2 text-sm md:text-base pt-2">
          <Prompt />
          <input
            ref={inputRef}
            type="text"
            value={currentInput}
            onChange={(e) => setCurrentInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent outline-none text-foreground caret-terminal-green ml-2 min-w-0"
            disabled={isTyping}
            autoFocus
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="off"
            data-testid="input-command"
          />
          {!currentInput && <span className="cursor-blink inline-block w-2.5 h-5 bg-terminal-green" />}
        </form>
        
        <div className="h-32" />
      </div>
    </div>
  );
}
