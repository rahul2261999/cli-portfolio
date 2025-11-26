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
╔════════════════════════════════════════════════════════════════╗
║                                                                ║
║   ██████╗  █████╗ ██╗  ██╗██╗   ██╗██╗                        ║
║   ██╔══██╗██╔══██╗██║  ██║██║   ██║██║                        ║
║   ██████╔╝███████║███████║██║   ██║██║                        ║
║   ██╔══██╗██╔══██║██╔══██║██║   ██║██║                        ║
║   ██║  ██║██║  ██║██║  ██║╚██████╔╝███████╗                   ║
║   ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝ ╚══════╝                   ║
║                                                                ║
║   ███████╗ █████╗ ██╗███╗   ██╗██╗                            ║
║   ██╔════╝██╔══██╗██║████╗  ██║██║                            ║
║   ███████╗███████║██║██╔██╗ ██║██║                            ║
║   ╚════██║██╔══██║██║██║╚██╗██║██║                            ║
║   ███████║██║  ██║██║██║ ╚████║██║                            ║
║   ╚══════╝╚═╝  ╚═╝╚═╝╚═╝  ╚═══╝╚═╝                            ║
║                                                                ║
╠════════════════════════════════════════════════════════════════╣
║   Software Engineer | Backend Developer                        ║
║   ${terminalData.location.padEnd(58)}║
╚════════════════════════════════════════════════════════════════╝

[*] Initializing terminal...
[*] Loading modules...
[✓] System ready.

Type 'help' to see available commands.
`;
    
    let index = 0;
    
    const typeBootSequence = () => {
      if (index < bootMessage.length) {
        setBootText(bootMessage.slice(0, index + 1));
        index++;
        setTimeout(typeBootSequence, 3);
      } else {
        setTimeout(() => {
          setShowBootSequence(false);
          inputRef.current?.focus();
        }, 400);
      }
    };

    setTimeout(typeBootSequence, 200);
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

  const Prompt = () => (
    <span className="inline-flex items-center">
      <span className="text-terminal-green">{terminalData.username}</span>
      <span className="text-muted-foreground">@</span>
      <span className="text-terminal-cyan">portfolio</span>
      <span className="text-muted-foreground">:</span>
      <span className="text-terminal-amber">~</span>
      <span className="text-white/80">$</span>
    </span>
  );

  if (showBootSequence) {
    return (
      <div 
        className="min-h-screen w-full bg-background p-3 md:p-4 overflow-hidden"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <pre className="text-terminal-green text-xs leading-tight whitespace-pre font-mono">
          {bootText}
          <span className="cursor-blink inline-block w-2 h-3 bg-terminal-green ml-0.5" />
        </pre>
      </div>
    );
  }

  return (
    <div 
      ref={terminalRef}
      className="min-h-screen w-full bg-background p-3 md:p-4 overflow-y-auto cursor-text"
      onClick={handleTerminalClick}
      style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      data-testid="terminal-output"
    >
      <style>{`
        div::-webkit-scrollbar { display: none; }
      `}</style>
      
      <div className="w-full space-y-3">
        <div className="mb-4 opacity-50">
          <pre className="text-terminal-green text-xs leading-tight whitespace-pre font-mono">
{`╔════════════════════════════════════════════════════════════════╗
║   ██████╗  █████╗ ██╗  ██╗██╗   ██╗██╗                        ║
║   ██╔══██╗██╔══██╗██║  ██║██║   ██║██║                        ║
║   ██████╔╝███████║███████║██║   ██║██║                        ║
║   ██╔══██╗██╔══██║██╔══██║██║   ██║██║                        ║
║   ██║  ██║██║  ██║██║  ██║╚██████╔╝███████╗                   ║
║   ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝ ╚══════╝                   ║
║   ███████╗ █████╗ ██╗███╗   ██╗██╗                            ║
║   ██╔════╝██╔══██╗██║████╗  ██║██║                            ║
║   ███████╗███████║██║██╔██╗ ██║██║                            ║
║   ╚════██║██╔══██║██║██║╚██╗██║██║                            ║
║   ███████║██║  ██║██║██║ ╚████║██║                            ║
║   ╚══════╝╚═╝  ╚═╝╚═╝╚═╝  ╚═══╝╚═╝                            ║
╠════════════════════════════════════════════════════════════════╣
║   Software Engineer | Backend Developer                        ║
║   ${terminalData.location.padEnd(58)}║
╚════════════════════════════════════════════════════════════════╝`}
          </pre>
          <p className="text-terminal-green/70 text-xs mt-2">
            Type <span className="text-terminal-amber">'help'</span> to see available commands.
          </p>
        </div>

        {history.map((entry, entryIndex) => (
          <div key={entry.timestamp} className="space-y-1">
            <div className="flex items-center gap-1 text-xs">
              <Prompt />
              <span className="text-foreground ml-1" data-testid={`command-${entryIndex}`}>{entry.command}</span>
            </div>
            
            {entry.outputs.length > 0 && (
              <div className="space-y-0 text-xs leading-relaxed font-mono">
                {entry.outputs.map((output, outputIndex) => {
                  if (output.type === "header") {
                    return (
                      <div key={outputIndex} className="text-terminal-amber whitespace-pre">
                        {output.content}
                      </div>
                    );
                  }
                  
                  if (output.type === "subheader") {
                    return (
                      <div key={outputIndex} className="text-terminal-cyan whitespace-pre">
                        {output.content}
                      </div>
                    );
                  }
                  
                  if (output.type === "link") {
                    return (
                      <a
                        key={outputIndex}
                        href={output.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-terminal-cyan hover:text-terminal-green hover:underline underline-offset-2 transition-colors whitespace-pre"
                        data-testid={`link-${output.href}`}
                      >
                        {output.content}
                      </a>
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
          </div>
        ))}
        
        <form onSubmit={handleSubmit} className="flex items-center gap-1 text-xs pt-1">
          <Prompt />
          <input
            ref={inputRef}
            type="text"
            value={currentInput}
            onChange={(e) => setCurrentInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent outline-none text-foreground caret-terminal-green ml-1 min-w-0 text-xs"
            disabled={isTyping}
            autoFocus
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="off"
            data-testid="input-command"
          />
          {!currentInput && <span className="cursor-blink inline-block w-2 h-3 bg-terminal-green" />}
        </form>
        
        <div className="h-24" />
      </div>
    </div>
  );
}
