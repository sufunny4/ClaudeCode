# CLAUDE.md - AI Assistant Guide for Pomodoro Timer Project

## Project Overview

This is a **Pomodoro Timer web application** (番茄鐘) built with vanilla JavaScript. It's a single-page application that helps users manage their time using the Pomodoro Technique with work sessions, short breaks, and long breaks.

**Repository**: sufunny4/ClaudeCode
**Primary Language**: Traditional Chinese (zh-TW) for UI text
**Technology Stack**: Vanilla JavaScript (ES6+), HTML5, CSS3

## Codebase Structure

```
ClaudeCode/
├── index.html          # Main HTML structure
├── script.js           # JavaScript application logic (PomodoroTimer class)
├── styles.css          # Complete styling with responsive design
└── .git/               # Git repository
```

### File Purposes

**index.html** (48 lines)
- Single HTML page with semantic structure
- Traditional Chinese labels (工作時間, 短休息, 長休息)
- Includes SVG-based circular progress indicator
- Links to external CSS and JavaScript files
- Key sections: timer display, controls, mode selector, statistics

**script.js** (211 lines)
- ES6 class-based architecture (`PomodoroTimer`)
- Implements timer logic with 25/5/15 minute defaults
- Uses Web Audio API for completion sounds
- Integrates Notification API for browser notifications
- Event-driven design with DOM manipulation
- Auto-switches between modes based on completed pomodoros

**styles.css** (256 lines)
- Modern glassmorphism design with backdrop-filter
- Responsive layout with mobile breakpoints (@media max-width: 600px)
- CSS animations (pulse effect for running timer)
- SVG circle progress ring styling
- Gradient background (purple to blue theme)
- Button states with hover/active/disabled styles

## Technology Stack & APIs

### Core Technologies
- **HTML5**: Semantic markup, meta viewport for responsiveness
- **CSS3**: Flexbox, gradients, backdrop-filter, animations, media queries
- **JavaScript ES6+**: Classes, arrow functions, template literals, const/let

### Browser APIs Used
- **Web Audio API**: `AudioContext`, `OscillatorNode`, `GainNode` for sound generation (script.js:159-176)
- **Notifications API**: Browser notifications with permission handling (script.js:178-204)
- **DOM API**: Event listeners, classList manipulation, element selection
- **setInterval/clearInterval**: Timer implementation (script.js:59-67)

## Key Code Patterns & Conventions

### Object-Oriented Architecture
The application uses a single class pattern:
```javascript
class PomodoroTimer {
    constructor() { /* state initialization */ }
    init() { /* event binding */ }
    start() { /* timer start logic */ }
    pause() { /* timer pause logic */ }
    reset() { /* timer reset logic */ }
    // ... other methods
}
```

### State Management
All application state is managed within the `PomodoroTimer` class:
- `currentMode`: 'work' | 'shortBreak' | 'longBreak'
- `timeLeft`: remaining seconds
- `isRunning`: boolean timer state
- `pomodoroCount`: completed work sessions
- Timer durations stored in `this.timers` object

### Naming Conventions
- **Variables**: camelCase (e.g., `timeLeft`, `currentMode`, `pomodoroCount`)
- **DOM Elements**: descriptive names with element type (e.g., `startBtn`, `progressCircle`, `timerDisplayDiv`)
- **Methods**: verb-based naming (e.g., `updateDisplay()`, `playSound()`, `switchMode()`)
- **CSS Classes**: kebab-case (e.g., `timer-display`, `mode-btn`, `progress-ring-circle`)

### UI/UX Patterns
- **Progressive Enhancement**: Checks for Notification API support before using
- **Accessibility**: Disabled state management for buttons
- **Visual Feedback**: Running state adds `.running` class with pulse animation
- **Responsive**: Mobile-first approach with column layout on small screens

## Development Workflow

### Git Workflow
- **Branch Naming**: Use `claude/` prefix for AI-assisted development branches
- **Current Branch**: `claude/claude-md-mihj5hqynxifno3y-01G1bRKrvvGHtYSvWT8tQUba`
- **Commit Style**: Descriptive commits in Traditional Chinese (e.g., "創建番茄鐘應用 - 包含完整的 HTML、CSS 和 JavaScript 實現")
- **Remote**: Uses local proxy for git operations

### Making Changes

When modifying this codebase:

1. **Read before editing**: Always read the target file completely before making changes
2. **Maintain language consistency**: Keep UI text in Traditional Chinese
3. **Preserve class-based structure**: Keep all logic within the `PomodoroTimer` class
4. **Test timer logic**: Verify that start/pause/reset functionality works correctly
5. **Check responsive design**: Ensure changes work on mobile breakpoint (≤600px)
6. **Maintain visual consistency**: Keep the glassmorphism/gradient theme

### Testing Considerations

Since this is a client-side only application:
- **Manual testing**: Open `index.html` in a browser
- **Timer accuracy**: Test that countdown works correctly
- **Mode switching**: Verify all three modes (work/short/long break) function
- **Notifications**: Test browser notification permissions and display
- **Audio**: Verify completion sound plays correctly
- **Responsive**: Test on various screen sizes
- **State persistence**: Note that state is NOT persisted (reloading resets everything)

## Code Quality Standards

### Current Code Characteristics
- **No dependencies**: Pure vanilla JavaScript, no frameworks or libraries
- **Clean separation**: HTML structure, CSS styling, JS behavior clearly separated
- **Event-driven**: Uses addEventListener for all user interactions
- **Modern JavaScript**: ES6 classes, arrow functions, template literals, const/let
- **Commented code**: Chinese comments explaining key sections

### When Adding Features
- **Keep it vanilla**: Do not introduce frameworks unless absolutely necessary
- **Maintain simplicity**: This is intentionally a simple, focused application
- **Progressive enhancement**: Check for API support before using (like Notifications)
- **Responsive by default**: Test all changes on mobile viewport
- **Accessibility**: Maintain proper button states and semantic HTML

## Key Business Logic

### Pomodoro Cycle
1. Work session: 25 minutes
2. After completion: increment `pomodoroCount`
3. Every 4 pomodoros: trigger long break (15 min)
4. Otherwise: trigger short break (5 min)
5. After break: return to work mode

### Timer Mechanics
- Timer counts down every second using `setInterval`
- Progress ring updates each second (circumference calculation at script.js:143-148)
- Time display formats as MM:SS with zero-padding
- Completion triggers: sound + notification + auto mode-switch

## Common Modification Patterns

### Changing Timer Durations
Modify the `timers` object in constructor (script.js:5-9):
```javascript
this.timers = {
    work: 25,        // minutes
    shortBreak: 5,
    longBreak: 15
};
```

### Adding New UI Elements
1. Add HTML structure to `index.html`
2. Add styles to `styles.css` following existing patterns
3. Select element in constructor: `this.newElement = document.getElementById('newId')`
4. Bind events in `init()` method
5. Add corresponding methods to handle functionality

### Modifying Visual Theme
- Background gradient: styles.css:9
- Glassmorphism effect: styles.css:19-24
- Button colors: styles.css:117-142
- Progress ring color: styles.css:72

## AI Assistant Guidelines

### When Asked to Add Features
1. Maintain the single-class architecture
2. Keep all timer logic within `PomodoroTimer` class
3. Follow existing naming conventions
4. Update both HTML, CSS, and JS as needed
5. Test that existing functionality isn't broken
6. Keep Traditional Chinese for user-facing text

### When Asked to Fix Bugs
1. Read the entire relevant file first
2. Understand the state management flow
3. Check both timer state and DOM state
4. Verify event listener bindings
5. Test edge cases (pause during last second, mode switch while running, etc.)

### When Asked About the Code
1. Reference specific line numbers (e.g., "script.js:159-176")
2. Explain the Pomodoro technique context if needed
3. Note that this is a learning/portfolio project (simple, clean code)
4. Point out the lack of persistence (no localStorage/backend)

## Dependencies & Requirements

### Runtime Requirements
- Modern web browser with ES6 support
- Support for:
  - Web Audio API (AudioContext)
  - Notifications API (optional, progressive enhancement)
  - CSS backdrop-filter (for glassmorphism effect)
  - SVG rendering

### No Build Process
- No package.json or node_modules
- No bundler or transpiler needed
- Direct file serving works (can use any HTTP server or open directly)
- No environment variables or configuration files

## Deployment Notes

### Hosting Options
This is a static site that can be deployed to:
- GitHub Pages
- Netlify
- Vercel
- Any static file hosting service
- Simple HTTP server (Python, Node, etc.)

### No Build Step Required
Simply deploy the three files as-is. No compilation or bundling needed.

### Browser Compatibility Notes
- Needs modern browser for ES6 classes
- Safari requires webkit prefix for AudioContext
- Notification API requires user permission (handled in code)
- backdrop-filter may not work on older browsers (degrades gracefully)

## Future Enhancement Considerations

If extending this application, consider:
- **localStorage**: Persist pomodoroCount and settings
- **Custom durations**: Allow users to configure timer lengths
- **Settings panel**: Sound volume, notification preferences
- **History/Statistics**: Track daily/weekly pomodoro counts
- **Dark mode toggle**: Already has dark theme, could add light mode
- **Keyboard shortcuts**: Space to start/pause, R to reset, etc.
- **Sound customization**: Different alert sounds or upload custom sounds
- **i18n**: Support multiple languages beyond Traditional Chinese

## Git Operations

### Pushing Changes
Always push to branches with `claude/` prefix:
```bash
git push -u origin claude/[branch-name]
```

### Commit Messages
Use Traditional Chinese for consistency with existing history:
```bash
git commit -m "新增功能 - [feature description]"
git commit -m "修復錯誤 - [bug description]"
git commit -m "更新樣式 - [style changes]"
```

## Contact & Support

For questions or issues with this codebase:
- Review this CLAUDE.md file first
- Check the git history for context: `git log --oneline`
- Examine the simple 3-file structure before making assumptions
- Remember: this is a vanilla JS project, no complex build systems

---

**Last Updated**: 2025-11-27
**Codebase Version**: Initial implementation with complete Pomodoro functionality
**Total Lines of Code**: ~515 lines (HTML: 48, CSS: 256, JS: 211)
