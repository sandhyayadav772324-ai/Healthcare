# Troubleshooting Guide

## Common Issues & Solutions

### Build & Setup Issues

#### Issue: "npm: command not found" or "bun: command not found"

**Cause**: Node.js/npm or Bun package manager not installed

**Solution**:
- Install Node.js from https://nodejs.org (includes npm)
- OR install Bun from https://bun.sh
- Verify: `npm --version` or `bun --version`

---

#### Issue: "Module not found" or "Cannot find module"

**Cause**: Dependencies not installed

**Solution**:
```bash
# Clear node_modules and lockfile
rm -r node_modules package-lock.json
# Or on Windows
rmdir /s node_modules
del package-lock.json

# Reinstall
npm install
```

---

#### Issue: "VITE v5.4 - Red squiggly lines in IDE"

**Cause**: TypeScript configuration issue

**Solution**:
1. Reload VS Code window: `Ctrl+Shift+P` → "Developer: Reload Window"
2. Or run `npm run dev` - errors will resolve on build
3. Check `tsconfig.json` exists in root

---

#### Issue: Port 5173 already in use

**Cause**: Another app using the same port

**Solution**:
```bash
# Use a different port
npm run dev -- --port 5174

# Or kill process using port (PowerShell)
Get-Process | Where-Object {$_.Handles -eq 'node'} | Stop-Process -Force
```

---

### Runtime Issues

#### Issue: localStorage errors "Uncaught QuotaExceededError"

**Cause**: localStorage is full or disabled

**Solution**:
```bash
# Clear browser storage
# In DevTools Console:
localStorage.clear()
sessionStorage.clear()

# Or hard reset (Windows)
Ctrl+Shift+Delete in browser → Clear all data
```

---

#### Issue: Page shows "Not Found" but route exists

**Cause**: Router not properly configured

**Solution**:
1. Check `App.tsx` has all routes defined
2. Verify path in sidebar matches route path
3. Check spelling - paths are case-sensitive

Example:
```tsx
// App.tsx should have:
<Route path="/dashboard" element={<Dashboard />} />
```

---

#### Issue: Charts not displaying data

**Cause**: Recharts component not rendering or missing data

**Solution**:
```typescript
// Ensure data array is not empty
const chartData = [
  { name: 'Mon', value: 10 },
  { name: 'Tue', value: 20 },
  // ... minimum 2 data points needed
];

// Check chart wrapper has ResponsiveContainer
<ResponsiveContainer width="100%" height={300}>
  <LineChart data={chartData}>
    {/* ... */}
  </LineChart>
</ResponsiveContainer>
```

---

#### Issue: Images not loading (favicon, placeholders)

**Cause**: Asset path incorrect

**Solution**:
1. Check files exist in `public/` folder
2. Use correct path: `/filename` (not `./public/filename`)
3. Clear browser cache: `Ctrl+Shift+Delete`

Example:
```tsx
// Correct
<img src="/placeholder.svg" alt="..." />

// Wrong
<img src="./public/placeholder.svg" alt="..." />
```

---

### Styling Issues

#### Issue: Tailwind CSS classes not applying

**Cause**: Tailwind not properly configured

**Solution**:
1. Check `tailwind.config.ts` exists
2. Verify content paths:
   ```ts
   content: [
     "./index.html",
     "./src/**/*.{js,ts,jsx,tsx}",
   ]
   ```
3. Check `src/index.css` imports:
   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```
4. Restart dev server: Kill terminal and `npm run dev`

---

#### Issue: Dark mode not working

**Cause**: Dark mode provider not configured

**Solution**:
1. Check provider in `main.tsx`:
   ```tsx
   // May need to add:
   <html className="dark">
   ```
2. Use dark prefix: `dark:bg-slate-900`
3. Test: Add `dark:` class and check in DevTools

---

#### Issue: Components look different on mobile

**Cause**: Responsive design not working

**Solution**:
1. Check Tailwind breakpoints used: `sm:`, `md:`, `lg:`, `xl:`
2. Add responsive classes:
   ```tsx
   className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
   ```
3. Test in Chrome DevTools mobile mode: `F12` → toggle mobile icon
4. Check viewport meta tag in `index.html`:
   ```html
   <meta name="viewport" content="width=device-width, initial-scale=1.0" />
   ```

---

### Component Issues

#### Issue: Button onClick not working

**Cause**: Event handler not properly bound

**Solution**:
```tsx
// Correct
<button onClick={() => handleClick()}>Click</button>
<button onClick={handleClick}>Click</button>

// Wrong
<button onClick={handleClick()}>Click</button> // Executes immediately
```

---

#### Issue: Form input values not updating

**Cause**: State not properly managed

**Solution**:
```tsx
const [formData, setFormData] = useState({ name: '' });

// Correct
const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData(prev => ({ ...prev, [name]: value }));
};

<input 
  name="name"
  value={formData.name}
  onChange={handleChange}
/>
```

---

#### Issue: Toast/Alert notifications not showing

**Cause**: Toast provider not setup

**Solution**:
1. Check `main.tsx` has `Toaster` component:
   ```tsx
   import { Toaster } from "@/components/ui/toaster"
   
   <Toaster />
   ```
2. Use hook correctly:
   ```tsx
   const { toast } = useToast();
   
   toast({
     title: "Success",
     description: "Operation completed"
   });
   ```

---

#### Issue: Sidebar navigation not responding

**Cause**: Navigation event handler issues

**Solution**:
1. Verify `useNavigate` hook is used:
   ```tsx
   const navigate = useNavigate();
   navigate('/dashboard');
   ```
2. Check sidebar links:
   ```tsx
   <NavLink to="/dashboard">Dashboard</NavLink>
   ```
3. Verify routes exist in `App.tsx`

---

### API/Data Issues

#### Issue: "Cannot read property of undefined"

**Cause**: Accessing data before it loads

**Solution**:
```tsx
// Use optional chaining
const name = user?.name || 'Unknown';

// Or check before rendering
if (!user) return <div>Loading...</div>;
return <div>{user.name}</div>;
```

---

#### Issue: Data not persisting after page refresh

**Cause**: localStorage not properly used

**Solution**:
```tsx
// Save to localStorage
const saveData = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

// Load from localStorage
const loadData = (key) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : null;
};

// In component
useEffect(() => {
  const savedData = loadData('user');
  if (savedData) setUser(savedData);
}, []);
```

---

#### Issue: API requests failing silently

**Cause**: No error handling

**Solution**:
```tsx
const fetchData = async () => {
  try {
    const response = await fetch('/api/data');
    if (!response.ok) throw new Error('API Error');
    const data = await response.json();
    setData(data);
  } catch (error) {
    console.error('Fetch error:', error);
    toast({ title: 'Error', description: error.message });
  }
};
```

---

### Performance Issues

#### Issue: App feels slow or laggy

**Cause**: Unnecessary re-renders or heavy computations

**Solution**:
1. Use React DevTools Profiler: `F12` → Profiler tab
2. Memoize expensive components:
   ```tsx
   export const MyComponent = React.memo(({ data }) => {
     return <div>{data}</div>;
   });
   ```
3. Optimize state updates:
   ```tsx
   // Avoid
   const [count, setCount] = useState(0);
   objects.forEach(obj => setCount(count + 1)); // Bad

   // Better
   setCount(prev => prev + objects.length);
   ```

---

#### Issue: Large charts causing lag

**Cause**: Too much data or re-renders

**Solution**:
```tsx
// Limit data points
const chartData = allData.slice(0, 30); // Last 30 items

// Use useMemo
const memoizedData = useMemo(() => {
  return calculateChartData(data);
}, [data]);
```

---

### Browser Issues

#### Issue: Blank white page or infinite loading

**Cause**: JavaScript error or routing issue

**Solution**:
1. Open DevTools: `F12`
2. Check Console tab for errors
3. Check Network tab for failed requests
4. Hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)

---

#### Issue: Console warnings about missing props

**Cause**: Component prop validation

**Solution**:
```tsx
// Add proper types
interface CardProps {
  title: string;
  description?: string;
  children: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ title, description, children }) => {
  return <div>...</div>;
};
```

---

#### Issue: CSS not updating after changes

**Cause**: Browser cache

**Solution**:
1. Hard refresh page: `Ctrl+Shift+R`
2. Clear cache: DevTools → Application → Clear storage
3. Restart dev server: `npm run dev`

---

### Git & Version Control

#### Issue: Merge conflicts in package.json or lock files

**Cause**: Multiple edits to dependencies

**Solution**:
```bash
# Reinstall dependencies to resolve
rm -r node_modules package-lock.json
npm install
```

---

#### Issue: Cannot push to repository

**Cause**: Authentication or permission issue

**Solution**:
```bash
# Configure git
git config user.name "Your Name"
git config user.email "your@email.com"

# For SSH
git remote set-url origin git@github.com:user/repo.git

# For HTTPS
git remote set-url origin https://github.com/user/repo.git
```

---

## Advanced Debugging

### Enable Debug Logging

Add to `src/main.tsx`:
```typescript
// Development only
if (import.meta.env.DEV) {
  window.DEBUG = true;
  console.log('Debug mode enabled');
}
```

Then use:
```typescript
if (window.DEBUG) {
  console.log('Debug info:', data);
}
```

---

### Monitor localStorage

```typescript
// Add to browser console:
JSON.stringify(localStorage)

// Or clear it:
localStorage.clear()

// Or check specific key:
localStorage.getItem('authToken')
```

---

### Network Request Debugging

In browser DevTools:
1. Open Network tab
2. Filter by Fetch/XHR
3. Check request/response headers
4. Verify status codes (200, 404, 500, etc.)
5. Check payload in Request/Response tabs

---

### React DevTools

1. Install: https://react-devtools-tutorial.vercel.app/
2. Open DevTools → Components tab
3. Inspect component props and state
4. Track component re-renders: ⚙️ → Highlight updates

---

## Getting Help

If you encounter issues not listed here:

1. **Check the Documentation**:
   - PROJECT_DOCUMENTATION.md
   - QUICK_START.md
   - API_INTEGRATION.md
   - STYLING_GUIDE.md

2. **Search Online**:
   - React docs: https://react.dev
   - Tailwind docs: https://tailwindcss.com
   - Shadcn UI: https://ui.shadcn.com
   - Recharts: https://recharts.org

3. **Create a Minimal Reproduction**:
   - Isolate the issue to a single component
   - Remove unrelated code
   - Share the minimal example

4. **Check Error Stack Traces**:
   - Read from bottom to top
   - Look for your code (not library code)
   - Google the error message

5. **Common Debugging Steps**:
   - Clear cache: `Ctrl+Shift+Delete`
   - Restart dev server: Stop and `npm run dev`
   - Reinstall dependencies: `npm install`
   - Check browser console: `F12` → Console tab

---

## Performance Checklist

✅ Use `React.memo()` for expensive components
✅ Use `useMemo()` for expensive calculations
✅ Use `useCallback()` for event handlers passed to children
✅ Lazy load images: `<img loading="lazy" />`
✅ Code split pages with React Router
✅ Limit chart data points (max ~100 per chart)
✅ Use virtualization for long lists
✅ Minify images before deployment
✅ Enable production builds: `npm run build`
✅ Monitor bundle size: `npm run build -- --analyze`

---

**Pro Tip**: Most issues can be solved by:
1. Hard refresh: `Ctrl+Shift+R`
2. Clear storage: DevTools → Application → Clear
3. Restart dev server: `npm run dev`
4. Check browser console: `F12`

If the issue persists after these steps, check the documentation or create a detailed bug report.
