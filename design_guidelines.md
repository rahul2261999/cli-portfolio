# Terminal Portfolio Design Guidelines

## Design Approach: Terminal Emulator Reference
**Primary Inspiration:** Modern terminal emulators (iTerm2, Hyper, Windows Terminal) with enhanced UX
**Core Principle:** Authentic CLI experience with modern polish and smooth interactions

## Typography System

**Font Family:**
- Primary: 'JetBrains Mono', 'Fira Code', 'Courier New', monospace
- Single monospace font throughout for terminal authenticity

**Font Sizes:**
- Terminal text: 16px (desktop), 14px (mobile)
- Prompt: Same as terminal text
- Command output: Same as terminal text
- Maintain consistent sizing for authentic terminal feel

**Font Weights:**
- Regular (400) for all text
- Bold (700) for prompt username and command names in help output

## Layout System

**Spacing Units:** Use Tailwind units of 2, 4, 6, and 8
- Terminal padding: p-4 to p-6
- Line spacing: leading-relaxed (1.625)
- Command output gaps: space-y-2
- Section breaks in output: my-4

**Terminal Window Structure:**
- Full viewport height (min-h-screen)
- Container: max-w-5xl centered on desktop, full width on mobile
- Terminal header bar: h-8 with window controls (red/yellow/green dots)
- Content area: Scrollable terminal body with overflow-auto
- Bottom: Fixed input area with prompt

## Color Scheme

**Terminal Theme (Green Variant):**
- Background: Very dark gray/black (#0d1117 or similar)
- Primary text: Bright green (#00ff00 or #33ff33)
- Prompt symbol ($): Amber/yellow (#fbbf24)
- Username: Green (#10b981)
- Error text: Red (#ef4444)
- Link text: Cyan (#22d3ee) with underline
- Cursor: Blinking white/green block

**Alternative Amber Variant:**
- Primary text: Amber (#fbbf24)
- Keep other colors consistent

## Component Design

**Command Prompt:**
- Format: `[username@portfolio:~]$ `
- Username in green, rest in white/gray
- Cursor: Blinking block after prompt
- Input appears character by character with typing animation

**Output Formatting:**
- Plain text blocks for bio, skills, education
- Indented lists (4 spaces) for experience bullets
- Horizontal dividers: ASCII characters (─── or ---)
- Headings: UPPERCASE with spacing (e.g., "WORK EXPERIENCE")
- Clickable links: cyan text with → arrow prefix

**Command History Display:**
- Show previous command above output
- Greyed prompt for executed commands
- Clear visual separation between command and output

**Terminal Header:**
- Height: 32px
- Window controls: Three dots (red #ef4444, yellow #fbbf24, green #10b981)
- Title: "rahulsaini@portfolio" centered or left-aligned
- Subtle border-b separation

## Interaction Patterns

**Typing Animation:**
- Command input: 50-80ms per character
- Output: 10-20ms per character (faster than input)
- Smooth, consistent timing
- Cursor blink: 530ms interval

**Scrolling Behavior:**
- Auto-scroll to bottom on new output
- Smooth scroll animation
- Maintain scroll position when reviewing history
- Mobile: Prevent body scroll, only terminal scrolls

**Input Handling:**
- Click anywhere in terminal to focus input
- Mobile: Auto-focus and show keyboard on terminal tap
- Clear visual focus state on input area
- Command history with up/down arrows (optional enhancement)

## Responsive Design

**Desktop (≥768px):**
- Terminal window with shadow/border
- Centered on viewport
- Visible padding around terminal
- Header bar with window controls

**Mobile (<768px):**
- Full-width terminal
- Full viewport height
- Simplified header (optional controls)
- Larger touch targets for input
- Font size: 14px for readability

## Animations

**Use Sparingly:**
- Typing effect: Core feature, keep
- Cursor blink: Standard terminal behavior
- Smooth scroll: Subtle, performance-optimized
- Fade-in on load: Optional, brief

**Avoid:**
- Hover effects on text
- Elaborate transitions
- Distracting background animations

## Special Elements

**Links (socials command):**
- Format: `→ LinkedIn: [clickable_url]`
- Cyan color with underline on hover
- Opens in new tab (target="_blank")
- Maintain terminal aesthetic

**Error Messages:**
- Red text for "command not found"
- Format: `bash: [command]: command not found`
- Followed by help suggestion

**Loading State:**
- Initial boot: Display name and title with typing effect
- Brief pause before showing prompt
- No spinners or loaders

## Accessibility

**Keyboard Navigation:**
- Tab focuses on input
- Enter submits command
- All functionality keyboard-accessible

**Screen Readers:**
- ARIA labels for terminal regions
- Live region announcements for command output
- Semantic HTML structure

**Contrast:**
- Ensure text meets WCAG AA standards
- Green/amber on dark background: sufficient contrast
- Link colors: highly visible

## Content Formatting Guidelines

**Experience Output:**
```
WORK EXPERIENCE

Velotio Technologies (Remote)
Software Engineer | 08/2022 - Present
  • [bullet points with proper indentation]

[Repeat for each role]
```

**Skills Output:**
- Group by category (Tech Stack, Cloud & Core Skills)
- Comma-separated on single lines or bulleted list
- Consistent formatting

**No Images Required:**
Terminal interfaces are text-only. Focus on typography and spacing for visual hierarchy.