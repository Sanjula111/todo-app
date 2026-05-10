# Taskly — Todo App

A modern, elegant React todo application with priority levels, filtering, search, and local storage persistence.

## Features
- ✅ Add, edit, delete tasks
- 🎯 Priority levels (High / Normal / Low)
- 🔍 Real-time search
- 🗂 Filter by All / Active / Completed
- 📊 Progress stats bar
- 💾 Auto-saves to browser localStorage
- ✨ Smooth animations

## How to Run

### Prerequisites
- **Node.js** (v16 or higher) — download from https://nodejs.org
- **npm** (comes with Node.js)

### Steps

1. **Unzip** the project folder and open a terminal inside it:
   ```
   cd todo-app
   ```

2. **Install dependencies:**
   ```
   npm install
   ```
   *(This may take 1–2 minutes the first time)*

3. **Start the development server:**
   ```
   npm start
   ```

4. **Open in browser** — it will auto-open at:
   ```
   http://localhost:3000
   ```

### Build for production (optional)
```
npm run build
```
This creates a `build/` folder with optimized files ready for deployment.

## Tech Stack
- React 18
- CSS (custom design system, no UI library)
- localStorage for data persistence
