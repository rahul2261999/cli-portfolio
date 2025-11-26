import { terminalData } from "./terminalData";

export interface CommandOutput {
  type: "text" | "link" | "error" | "header" | "divider";
  content: string;
  href?: string;
}

export interface Command {
  name: string;
  description: string;
  execute: () => CommandOutput[];
}

const commands: Record<string, Command> = {
  help: {
    name: "help",
    description: "Display all available commands",
    execute: () => [
      { type: "header", content: "AVAILABLE COMMANDS" },
      { type: "divider", content: "" },
      { type: "text", content: "" },
      { type: "text", content: "  help         Display all available commands" },
      { type: "text", content: "  bio          Display my bio and summary" },
      { type: "text", content: "  contact      Show contact details and location" },
      { type: "text", content: "  socials      Show LinkedIn and GitHub links" },
      { type: "text", content: "  experience   Display professional experience" },
      { type: "text", content: "  skills       List technical skills" },
      { type: "text", content: "  education    Show education background" },
      { type: "text", content: "  achievements List key achievements" },
      { type: "text", content: "  clear        Clear the terminal screen" },
      { type: "text", content: "" },
      { type: "text", content: "  Tip: Use ↑ and ↓ arrows to navigate command history" }
    ]
  },

  bio: {
    name: "bio",
    description: "Display my bio and summary",
    execute: () => [
      { type: "header", content: "ABOUT ME" },
      { type: "divider", content: "" },
      { type: "text", content: "" },
      { type: "text", content: `  ${terminalData.bio}` }
    ]
  },

  contact: {
    name: "contact",
    description: "Show contact details and location",
    execute: () => [
      { type: "header", content: "CONTACT INFORMATION" },
      { type: "divider", content: "" },
      { type: "text", content: "" },
      { type: "text", content: `  Name      ${terminalData.name}` },
      { type: "text", content: `  Email     ${terminalData.email}` },
      { type: "text", content: `  Phone     ${terminalData.phone}` },
      { type: "text", content: `  Location  ${terminalData.location}` }
    ]
  },

  socials: {
    name: "socials",
    description: "Show LinkedIn and GitHub links",
    execute: () => [
      { type: "header", content: "SOCIAL LINKS" },
      { type: "divider", content: "" },
      { type: "text", content: "" },
      { type: "link", content: `  LinkedIn  ${terminalData.social.linkedin}`, href: terminalData.social.linkedin },
      { type: "link", content: `  GitHub    ${terminalData.social.github}`, href: terminalData.social.github }
    ]
  },

  experience: {
    name: "experience",
    description: "Display professional experience",
    execute: () => {
      const output: CommandOutput[] = [
        { type: "header", content: "WORK EXPERIENCE" },
        { type: "divider", content: "" },
        { type: "text", content: "" }
      ];

      terminalData.experience.forEach((exp, index) => {
        if (index > 0) {
          output.push({ type: "text", content: "" });
          output.push({ type: "text", content: "  ─────────────────────────────────────────" });
          output.push({ type: "text", content: "" });
        }
        
        output.push({ type: "text", content: `  ${exp.company}` });
        output.push({ type: "text", content: `  ${exp.position} | ${exp.duration}` });
        output.push({ type: "text", content: `  ${exp.location}` });
        output.push({ type: "text", content: "" });
        
        exp.responsibilities.forEach(resp => {
          output.push({ type: "text", content: `    • ${resp}` });
        });
      });

      return output;
    }
  },

  skills: {
    name: "skills",
    description: "List technical skills",
    execute: () => {
      const techStackItems = terminalData.skills.techStack.split(", ");
      const cloudItems = terminalData.skills.cloudAndCore.split(", ");
      
      return [
        { type: "header", content: "TECHNICAL SKILLS" },
        { type: "divider", content: "" },
        { type: "text", content: "" },
        { type: "text", content: "  Tech Stack:" },
        { type: "text", content: `    ${techStackItems.slice(0, 6).join(" | ")}` },
        { type: "text", content: `    ${techStackItems.slice(6, 12).join(" | ")}` },
        { type: "text", content: `    ${techStackItems.slice(12).join(" | ")}` },
        { type: "text", content: "" },
        { type: "text", content: "  Cloud & Core:" },
        { type: "text", content: `    ${cloudItems.join(" | ")}` }
      ];
    }
  },

  education: {
    name: "education",
    description: "Show education background",
    execute: () => {
      const output: CommandOutput[] = [
        { type: "header", content: "EDUCATION" },
        { type: "divider", content: "" },
        { type: "text", content: "" }
      ];

      terminalData.education.forEach((edu, index) => {
        if (index > 0) {
          output.push({ type: "text", content: "" });
        }
        output.push({ type: "text", content: `  ${edu.institution}` });
        output.push({ 
          type: "text", 
          content: edu.grade 
            ? `    ${edu.degree} | ${edu.grade} | ${edu.year}` 
            : `    ${edu.degree} | ${edu.year}` 
        });
      });

      return output;
    }
  },

  achievements: {
    name: "achievements",
    description: "List key achievements",
    execute: () => {
      const output: CommandOutput[] = [
        { type: "header", content: "KEY ACHIEVEMENTS" },
        { type: "divider", content: "" },
        { type: "text", content: "" }
      ];

      terminalData.achievements.forEach((achievement, index) => {
        output.push({ type: "text", content: `  [${String(index + 1).padStart(2, '0')}] ${achievement}` });
      });

      return output;
    }
  },

  clear: {
    name: "clear",
    description: "Clear the terminal screen",
    execute: () => []
  }
};

export function getCommand(name: string): Command | null {
  return commands[name.toLowerCase()] || null;
}

export function getAllCommands(): Command[] {
  return Object.values(commands);
}

export function executeCommand(commandName: string): { outputs: CommandOutput[], shouldClear: boolean } {
  const trimmedCommand = commandName.trim().toLowerCase();
  
  if (!trimmedCommand) {
    return { outputs: [], shouldClear: false };
  }

  const command = getCommand(trimmedCommand);
  
  if (!command) {
    return {
      outputs: [
        { type: "error", content: `bash: ${commandName}: command not found` },
        { type: "text", content: `Type 'help' to see available commands.` }
      ],
      shouldClear: false
    };
  }

  if (command.name === "clear") {
    return { outputs: [], shouldClear: true };
  }

  return { outputs: command.execute(), shouldClear: false };
}
