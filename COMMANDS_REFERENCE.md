# Quick Commands Reference

## Essential Commands

### Installation
```bash
# Install all dependencies
npm install

# Verify installation
npm --version
node --version
```

### Development
```bash
# Start development server (http://localhost:5173)
npm run dev

# Start with custom port
npm run dev -- --port 5174

# Run in strict mode with hot reload
npm run dev
```

### Building
```bash
# Create production build
npm run build

# Preview production build locally
npm run preview

# Check bundle size
npm run build  # Check terminal output
```

### Testing
```bash
# Run unit tests
npm run test

# Run tests in UI mode
npm run test:ui

# Check test coverage
npm run test:coverage

# Watch mode for development
npm run test -- --watch
```

### Linting & Formatting
```bash
# Check code quality
npm run lint

# Format code (if prettier configured)
npm run format
```

---

## Database & Environment

### Environment Setup
```bash
# Create .env.local file (Windows PowerShell)
$content = @"
VITE_API_BASE_URL=http://localhost:3000/api
VITE_API_TIMEOUT=10000
"@
Set-Content -Path .env.local -Value $content

# Or manually create and add:
# VITE_API_BASE_URL=http://localhost:3000/api
# VITE_API_TIMEOUT=10000
```

---

## Useful Development Commands

### Clear & Reinstall
```bash
# Complete clean install
rm -r node_modules package-lock.json
npm install

# Or on Windows
rmdir /s node_modules
del package-lock.json
npm install

# Clear all caches
npm cache clean --force
```

### Verify Setup
```bash
# Check installed packages
npm list

# Check outdated packages
npm outdated

# Check npm version
npm --version

# Check Node version
node --version
```

---

## Navigation & File Management

### Project Structure
```bash
# List all files
ls -la

# List source files
ls src/

# List pages
ls src/pages/

# List components
ls src/components/

# Count files
find . -type f -name "*.tsx" | wc -l
```

### Edit Files
```bash
# Open in VS Code
code .

# Open specific file
code src/pages/Dashboard.tsx

# Open terminal in current directory
# Ctrl+Shift+`
```

---

## Git Commands (if using version control)

### Initial Setup
```bash
# Initialize repository
git init

# Configure user
git config user.name "Your Name"
git config user.email "your@email.com"

# Add all files
git add .

# Initial commit
git commit -m "Initial commit: AI Health Companion"

# Set main branch
git branch -M main

# Add remote
git remote add origin https://github.com/username/repo.git

# Push to GitHub
git push -u origin main
```

### Regular Workflow
```bash
# Check status
git status

# Add changes
git add .

# Commit changes
git commit -m "Add: feature description"

# Push to remote
git push

# Pull latest
git pull

# Create new branch
git checkout -b feature/new-feature

# Switch branch
git checkout main
```

---

## Debugging Commands

### Browser DevTools
```bash
# Open DevTools
F12

# Open DevTools (Windows/Linux)
Ctrl+Shift+I

# Open DevTools (Mac)
Cmd+Option+I

# Open Console
Ctrl+Shift+J

# Hard refresh (clear cache)
Ctrl+Shift+R

# Inspect element
Ctrl+Shift+C (then click)
```

### Console Debugging
```javascript
// Clear local storage
localStorage.clear()

// Check localStorage content
console.log(localStorage)

// Check specific item
console.log(localStorage.getItem('authToken'))

// Check sessionStorage
console.log(sessionStorage)

// Clear all storage
localStorage.clear()
sessionStorage.clear()
```

### Network Debugging
```
Open DevTools (F12)
→ Network tab
→ Refresh page
→ View requests/responses
→ Check status codes
→ Inspect headers
```

---

## Port Management

### Check if Port is Used
```bash
# Windows (PowerShell)
netstat -ano | findstr :5173

# macOS/Linux
lsof -i :5173

# Check all Node processes
Get-Process | Where-Object {$_.Name -eq 'node'}
```

### Kill Process on Port
```bash
# Windows (PowerShell as Admin)
Get-Process | Where-Object {$_.Handles -eq 'node'} | Stop-Process -Force

# macOS/Linux
kill -9 $(lsof -t -i :5173)

# Or use different port
npm run dev -- --port 5174
```

---

## Dependency Management

### Install Packages
```bash
# Add new package
npm install package-name

# Add dev dependency
npm install --save-dev package-name

# Add specific version
npm install package@1.2.3

# Install all from package.json
npm install
```

### Update Packages
```bash
# Update all packages
npm update

# Update specific package
npm update package-name

# Check outdated
npm outdated

# Update to latest major version
npm install package@latest
```

### Remove Packages
```bash
# Remove package
npm uninstall package-name

# Remove dev dependency
npm uninstall --save-dev package-name

# Remove from everywhere
npm prune
```

---

## Common Workflows

### Start a New Session
```bash
# 1. Navigate to project
cd path/to/Frontend\ copy

# 2. Install dependencies (first time only)
npm install

# 3. Start dev server
npm run dev

# 4. Open browser
# Navigate to http://localhost:5173
```

### Make a Change
```bash
# 1. Edit a file
# (File auto-reloads due to Vite HMR)

# 2. Check browser
# Changes appear automatically

# 3. Test the change
# Use DevTools to verify

# 4. Commit if using Git
git add .
git commit -m "Description"
git push
```

### Build for Production
```bash
# 1. Build project
npm run build

# 2. Preview build
npm run preview

# 3. Open browser
# Check http://localhost:5173

# 4. Upload dist/ folder to host
# Or deploy via Vercel/Netlify
```

### Debug an Issue
```bash
# 1. Open DevTools
F12

# 2. Check Console tab for errors

# 3. Check Network tab for failed requests

# 4. Restart dev server
# Ctrl+C to stop, then npm run dev

# 5. Clear cache
# Ctrl+Shift+R in browser

# 6. Check TROUBLESHOOTING.md for solution
```

---

## VS Code Shortcuts

### File Management
```
Ctrl+N         → New file
Ctrl+O         → Open file
Ctrl+S         → Save
Ctrl+Shift+S   → Save as
Ctrl+K Ctrl+W  → Close editor
Ctrl+Shift+P   → Command palette
```

### Editing
```
Ctrl+Z         → Undo
Ctrl+Y         → Redo
Ctrl+X         → Cut line
Ctrl+C         → Copy line
Ctrl+V         → Paste
Ctrl+/         → Toggle comment
Ctrl+H         → Find & replace
Ctrl+F         → Find
```

### Navigation
```
Ctrl+G         → Go to line
Ctrl+K Ctrl+T  → Change theme
Ctrl+`         → Toggle terminal
Ctrl+J         → Toggle panel
Ctrl+B         → Toggle sidebar
```

### Terminal
```
Ctrl+Shift+`   → Open terminal
Type command
Enter          → Run command
Ctrl+C         → Stop process
```

---

## Quick Fixes

### App Won't Start
```bash
# 1. Kill existing process
npm run dev
# If hangs, press Ctrl+C

# 2. Clear node_modules
rm -r node_modules package-lock.json
npm install

# 3. Try again
npm run dev

# 4. Check error message in terminal
```

### Port Already in Use
```bash
# 1. Kill process on port
Get-Process | Where-Object {$_.Name -eq 'node'} | Stop-Process -Force

# 2. Or use different port
npm run dev -- --port 5174
```

### Module Not Found
```bash
# 1. Reinstall dependencies
npm install

# 2. Clear cache
npm cache clean --force

# 3. Restart dev server
npm run dev
```

### Styles Not Applying
```bash
# 1. Hard refresh browser
Ctrl+Shift+R

# 2. Restart dev server
# Ctrl+C, then npm run dev

# 3. Check tailwind.config.ts
# Verify content paths
```

### localStorage Issues
```bash
# In browser console
localStorage.clear()
sessionStorage.clear()

# Then refresh page
# Ctrl+Shift+R
```

---

## Production Deployment

### Build Steps
```bash
# 1. Create build
npm run build

# 2. Verify build
npm run preview

# 3. Test build locally
# Check http://localhost:5173

# 4. Deploy
# Copy dist/ folder to hosting
# Or push to GitHub for auto-deploy
```

### Vercel Deploy
```bash
# 1. Install Vercel CLI
npm i -g vercel

# 2. Login to Vercel
vercel login

# 3. Deploy
vercel

# 4. Follow prompts
# Answer questions about project
```

### Netlify Deploy
```bash
# 1. Install Netlify CLI
npm i -g netlify-cli

# 2. Login to Netlify
netlify login

# 3. Deploy
netlify deploy

# 4. Select dist folder
# When prompted for publish directory
```

---

## Monitoring & Logs

### Check Dev Server Logs
```
Watch terminal where you ran: npm run dev

Shows:
- Port number (5173)
- Local URL
- Changes and hot reloads
- Build errors
- Warnings
```

### Check Build Logs
```
Run: npm run build

Shows:
- File sizes
- Build warnings
- Chunk sizes
- Total bundle size
```

### Check Test Logs
```
Run: npm run test

Shows:
- Passed tests ✓
- Failed tests ✗
- Coverage report
- Test duration
```

---

## Useful Tools

### Package Management
```bash
npm                    # Node Package Manager
yarn                   # Alternative package manager
bun                    # Fast alternative to npm
pnpm                   # Space-efficient package manager
```

### Code Editors
```
VS Code                # Recommended
WebStorm              # Professional IDE
Sublime Text          # Light editor
Vim                   # Terminal editor
```

### Browser Tools
```
Chrome DevTools       # Open with F12
Firefox DevTools      # Open with F12
Safari DevTools       # Cmd+Option+I
React DevTools        # Browser extension
```

### Online Tools
```
CodePen              # Test code snippets
StackBlitz           # Browser IDE
Replit               # Online IDE
GitHub               # Version control
```

---

## Documentation Commands

### View Documentation
```bash
# Open README
# In VS Code, open README_MAIN.md

# Search in documentation
# Ctrl+F within markdown file

# View all docs
# Check Frontend copy/ folder
# All .md files are documentation
```

### Create Notes
```bash
# Create personal notes file
touch NOTES.md

# Add notes as you work
# Keep track of customizations

# Reference later
# When making similar changes
```

---

## Help Commands

### Get Help
```bash
npm help
npm help install
npm help dev
npm help build
npm help test
```

### Check Versions
```bash
npm --version
node --version
npm list
npm outdated
```

### Documentation
```bash
# React documentation
# https://react.dev

# Tailwind documentation
# https://tailwindcss.com/docs

# TypeScript handbook
# https://www.typescriptlang.org/docs

# Vite guide
# https://vitejs.dev/guide/
```

---

## Summary Table

| Task | Command |
|------|---------|
| **Install** | `npm install` |
| **Start Dev** | `npm run dev` |
| **Build** | `npm run build` |
| **Preview Build** | `npm run preview` |
| **Run Tests** | `npm run test` |
| **Test UI** | `npm run test:ui` |
| **Check Lint** | `npm run lint` |
| **Add Package** | `npm install name` |
| **Remove Package** | `npm uninstall name` |
| **Update Package** | `npm update name` |
| **Clear Cache** | `npm cache clean --force` |
| **Reinstall** | `rm -r node_modules && npm install` |
| **Check Version** | `npm --version` |
| **Open DevTools** | `F12` |
| **Hard Refresh** | `Ctrl+Shift+R` |
| **Kill Dev Server** | `Ctrl+C` |

---

## PowerShell Tips (Windows)

```powershell
# Navigate to folder
cd "C:\path\to\project"

# List files
ls

# Create file
New-Item -Name "filename" -ItemType "file"

# Create folder
New-Item -Name "foldername" -ItemType "directory"

# Delete file
Remove-Item "filename"

# Delete folder
Remove-Item -r "foldername"

# Open VS Code
code .

# Open Explorer
explorer .

# Open in browser
Start-Process "http://localhost:5173"
```

---

## Next Command

After setup, run this:
```bash
npm install && npm run dev
```

Then open **http://localhost:5173** in your browser! 🚀

---

**All Commands Reference Ready!**

Use this guide to quickly find any command you need during development.
