import { terminalData } from "./terminalData";

export interface CommandOutput {
  type: "text" | "link" | "error" | "header" | "subheader";
  content: string;
  href?: string;
}

export interface Command {
  name: string;
  description: string;
  execute: () => CommandOutput[];
}

const createHeader = (title: string): CommandOutput[] => {
  const line = "═".repeat(50);
  return [
    { type: "header", content: `╔${line}╗` },
    { type: "header", content: `║  ${title.padEnd(48)}║` },
    { type: "header", content: `╚${line}╝` }
  ];
};

const createSubHeader = (title: string): CommandOutput[] => {
  return [
    { type: "subheader", content: `┌─── ${title} ${"─".repeat(Math.max(0, 40 - title.length))}┐` }
  ];
};

const commands: Record<string, Command> = {
  help: {
    name: "help",
    description: "Display all available commands",
    execute: () => [
      ...createHeader("AVAILABLE COMMANDS"),
      { type: "text", content: "" },
      { type: "text", content: "  help .............. Display all available commands" },
      { type: "text", content: "  all ............... Print complete portfolio" },
      { type: "text", content: "  bio ............... Display my bio and summary" },
      { type: "text", content: "  contact ........... Show contact details and location" },
      { type: "text", content: "  socials ........... Show LinkedIn and GitHub links" },
      { type: "text", content: "  experience ........ Display professional experience" },
      { type: "text", content: "  skills ............ List technical skills" },
      { type: "text", content: "  education ......... Show education background" },
      { type: "text", content: "  achievements ...... List key achievements" },
      { type: "text", content: "  clear ............. Clear the terminal screen" },
      { type: "text", content: "" },
      { type: "text", content: "  [TIP] Use ↑↓ arrows to navigate command history" }
    ]
  },

  bio: {
    name: "bio",
    description: "Display my bio and summary",
    execute: () => [
      ...createHeader("ABOUT ME"),
      { type: "text", content: "" },
      { type: "text", content: terminalData.bio }
    ]
  },

  contact: {
    name: "contact",
    description: "Show contact details and location",
    execute: () => [
      ...createHeader("CONTACT INFORMATION"),
      { type: "text", content: "" },
      { type: "text", content: `  ┌──────────────────────────────────────────┐` },
      { type: "text", content: `  │  Name     :  ${terminalData.name.padEnd(26)}│` },
      { type: "text", content: `  │  Email    :  ${terminalData.email.padEnd(26)}│` },
      { type: "text", content: `  │  Phone    :  ${terminalData.phone.padEnd(26)}│` },
      { type: "text", content: `  │  Location :  ${terminalData.location.padEnd(26)}│` },
      { type: "text", content: `  └──────────────────────────────────────────┘` }
    ]
  },

  socials: {
    name: "socials",
    description: "Show LinkedIn and GitHub links",
    execute: () => [
      ...createHeader("SOCIAL LINKS"),
      { type: "text", content: "" },
      { type: "text", content: "  ┌─────────────────────────────────────────────────┐" },
      { type: "link", content: `  │  [>] LinkedIn : ${terminalData.social.linkedin}`, href: terminalData.social.linkedin },
      { type: "link", content: `  │  [>] GitHub   : ${terminalData.social.github}`, href: terminalData.social.github },
      { type: "text", content: "  └─────────────────────────────────────────────────┘" }
    ]
  },

  experience: {
    name: "experience",
    description: "Display professional experience",
    execute: () => {
      const output: CommandOutput[] = [
        ...createHeader("WORK EXPERIENCE")
      ];

      terminalData.experience.forEach((exp, index) => {
        output.push({ type: "text", content: "" });
        output.push(...createSubHeader(`${exp.company} | ${exp.duration}`));
        output.push({ type: "text", content: `  │  Position: ${exp.position}` });
        output.push({ type: "text", content: `  │  Location: ${exp.location}` });
        output.push({ type: "text", content: "  │" });
        
        exp.responsibilities.forEach(resp => {
          output.push({ type: "text", content: `  │  ► ${resp}` });
        });
        
        output.push({ type: "text", content: "  └" + "─".repeat(45) });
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
      
      const output: CommandOutput[] = [
        ...createHeader("TECHNICAL SKILLS"),
        { type: "text", content: "" },
        ...createSubHeader("Tech Stack"),
      ];
      
      techStackItems.forEach(item => {
        output.push({ type: "text", content: `  │  ◆ ${item}` });
      });
      output.push({ type: "text", content: "  └" + "─".repeat(45) });
      
      output.push({ type: "text", content: "" });
      output.push(...createSubHeader("Cloud & Core Skills"));
      
      cloudItems.forEach(item => {
        output.push({ type: "text", content: `  │  ◆ ${item}` });
      });
      output.push({ type: "text", content: "  └" + "─".repeat(45) });
      
      return output;
    }
  },

  education: {
    name: "education",
    description: "Show education background",
    execute: () => {
      const output: CommandOutput[] = [
        ...createHeader("EDUCATION"),
        { type: "text", content: "" }
      ];

      terminalData.education.forEach((edu) => {
        output.push(...createSubHeader(edu.institution));
        output.push({ type: "text", content: `  │  Degree : ${edu.degree}` });
        if (edu.grade) {
          output.push({ type: "text", content: `  │  Grade  : ${edu.grade}` });
        }
        output.push({ type: "text", content: `  │  Year   : ${edu.year}` });
        output.push({ type: "text", content: "  └" + "─".repeat(45) });
        output.push({ type: "text", content: "" });
      });

      return output;
    }
  },

  achievements: {
    name: "achievements",
    description: "List key achievements",
    execute: () => {
      const output: CommandOutput[] = [
        ...createHeader("KEY ACHIEVEMENTS"),
        { type: "text", content: "" },
        { type: "text", content: "  ╭" + "─".repeat(60) + "╮" }
      ];

      terminalData.achievements.forEach((achievement, index) => {
        output.push({ type: "text", content: `  │ [${String(index + 1).padStart(2, '0')}] ${achievement}` });
      });
      
      output.push({ type: "text", content: "  ╰" + "─".repeat(60) + "╯" });

      return output;
    }
  },

  all: {
    name: "all",
    description: "Print complete portfolio",
    execute: () => {
      const output: CommandOutput[] = [];
      
      output.push(...commands.bio.execute());
      output.push({ type: "text", content: "" });
      output.push({ type: "text", content: "" });
      
      output.push(...commands.contact.execute());
      output.push({ type: "text", content: "" });
      output.push({ type: "text", content: "" });
      
      output.push(...commands.socials.execute());
      output.push({ type: "text", content: "" });
      output.push({ type: "text", content: "" });
      
      output.push(...commands.experience.execute());
      output.push({ type: "text", content: "" });
      output.push({ type: "text", content: "" });
      
      output.push(...commands.skills.execute());
      output.push({ type: "text", content: "" });
      output.push({ type: "text", content: "" });
      
      output.push(...commands.education.execute());
      output.push({ type: "text", content: "" });
      output.push({ type: "text", content: "" });
      
      output.push(...commands.achievements.execute());
      output.push({ type: "text", content: "" });
      output.push({ type: "text", content: "═".repeat(52) });
      output.push({ type: "text", content: "  Thank you for viewing my portfolio!" });
      output.push({ type: "text", content: "  Feel free to reach out via contact or socials." });
      output.push({ type: "text", content: "═".repeat(52) });
      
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
