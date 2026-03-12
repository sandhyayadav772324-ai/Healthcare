# UI/UX & Styling Guide

## Color Palette

### Primary Colors
```
Blue: #3b82f6 (rgb(59, 130, 246))
Emerald: #10b981 (rgb(16, 185, 129))
```

### Semantic Colors
```
Success: #10b981 (Green)
Warning: #f59e0b (Amber)
Error: #ef4444 (Red)
Info: #3b82f6 (Blue)
```

### Background Colors
```
Light: #ffffff (White)
Light Subtle: #f8fafc (Slate-50)
Dark: #0f172a (Slate-950)
Dark Subtle: #1e293b (Slate-800)
```

### Text Colors
```
Primary: #1f2937 (Gray-900)
Secondary: #6b7280 (Gray-500)
Light: #f9fafb (Gray-50)
```

## Typography

### Font Stack
```
Family: Plus Jakarta Sans, Inter, sans-serif
```

### Sizes
```
H1: 28-32px, Bold (font-bold)
H2: 24px, Bold
H3: 20px, Semibold
H4: 18px, Semibold
Body: 14-16px, Regular
Small: 12-14px, Regular
Label: 12px, Semibold
```

### Line Heights
```
Headings: 1.2-1.3
Body: 1.5-1.6
Dense: 1.2
```

## Spacing System

### Base Unit: 4px

```
Spacing Scale:
0px    = 0
4px    = 1
8px    = 2
12px   = 3
16px   = 4
20px   = 5
24px   = 6
28px   = 7
32px   = 8
40px   = 10
48px   = 12
56px   = 14
64px   = 16
80px   = 20
96px   = 24
```

## Components Styling

### Cards
```
Border: 1px solid #e2e8f0 (dark: #334155)
Border Radius: 8px-12px
Padding: 16px (md: 24px)
Shadow: 0 1px 3px rgba(0,0,0,0.1)
Hover Shadow: 0 10px 15px rgba(0,0,0,0.1)
```

### Buttons
```
Primary:
  - Background: gradient-to-r from-blue-500 to-emerald-500
  - Text: white, semibold
  - Padding: 8px 16px (md: 10px 20px)
  - Border Radius: 6px
  - Hover: opacity-90

Secondary:
  - Border: 1px solid #e2e8f0
  - Text: slate-900 (dark: slate-100)
  - Background: transparent
  - Hover: bg-slate-100 (dark: bg-slate-800)

Sizes:
  - sm: py-1.5 px-3, text-sm
  - md: py-2 px-4, text-base (default)
  - lg: py-3 px-6, text-lg
```

### Input Fields
```
Border: 1px solid #e2e8f0 (focus: blue-500)
Border Radius: 6px
Padding: 8px 12px
Font: 14px
Placeholder: #9ca3af
Focus: outline-none ring-2 ring-blue-500
```

### Labels
```
Font Size: 12px (small), 14px (regular)
Font Weight: 600 (semibold)
Color: #374151 (dark: #d1d5db)
Margin Bottom: 8px
```

### Alerts & Notifications
```
Info (Blue):
  Background: #dbeafe (dark: #1e3a8a)
  Border: #93c5fd (dark: #3b82f6)
  Text: #1e40af (dark: #93c5fd)

Success (Green):
  Background: #dcfce7 (dark: #14532d)
  Border: #86efac (dark: #16a34a)
  Text: #15803d (dark: #86efac)

Warning (Amber):
  Background: #fef3c7 (dark: #451a03)
  Border: #fcd34d (dark: #d97706)
  Text: #b45309 (dark: #fbbf24)

Error (Red):
  Background: #fee2e2 (dark: #7f1d1d)
  Border: #fca5a5 (dark: #dc2626)
  Text: #b91c1c (dark: #fca5a5)
```

### Progress Indicators
```
Bar Height: 4px-8px
Background: #e5e7eb
Progress: linear gradient blue to emerald
Border Radius: 9999px
```

## Responsive Design

### Breakpoints
```
sm: 640px
md: 768px
lg: 1024px
xl: 1280px
2xl: 1536px
```

### Grid Layouts
```
Mobile: 1 column
Tablet (md): 2 columns
Desktop (lg): 3 columns
Large (xl): 4 columns
```

### Padding
```
Mobile: 16px horizontal, 12px vertical
Tablet: 20px horizontal, 16px vertical
Desktop: 24px horizontal, 20px vertical
```

## Icons

### Lucide React
```
Size Guide:
  xs: 12px
  sm: 16px (default)
  md: 20px
  lg: 24px
  xl: 32px
  2xl: 48px

Color: Inherit from parent or explicit color
Stroke Width: 2 (default)
```

### Common Icons
```
Navigation:
  - LayoutDashboard, Menu, Settings, LogOut

Health:
  - Heart, Activity, Brain, Pill

Actions:
  - Save, Trash2, Edit, Upload, Download

Status:
  - CheckCircle, AlertCircle, AlertTriangle, Info
```

## Animations

### Transitions
```
Fade: opacity 200ms ease-in-out
Slide: transform 200ms ease-in-out
Hover: 150ms ease-out
Focus: 200ms ease-in-out
```

### Classes
```
Fade: transition-opacity duration-200
Hover: hover:shadow-lg transition-all
```

## Accessibility

### Color Contrast
```
Normal text: 4.5:1 ratio minimum
Large text: 3:1 ratio minimum
```

### Focus States
```
Always visible ring-2 ring-offset-2
Color: ring-blue-500
Radius: match element border radius
```

### Button States
```
Normal: Visible, clickable
Hover: Shadow increase, opacity change
Active: Slight scale down
Disabled: opacity-50, cursor-not-allowed
Focus: ring-2 ring-offset-2 ring-blue-500
```

## Component Variants

### Card Variants
```
Default: bg-white border-slate-200
Hover: hover:shadow-lg hover:border-blue-300
Elevated: shadow-lg
Outlined: border-2 border-slate-300
Subtle: bg-slate-50
```

### Button Variants
```
Primary: gradient bg, white text
Secondary: transparent, bordered
Ghost: no background, hover overlay
Danger: red gradient for destructive
Success: green gradient for positive
```

### Text Variants
```
Heading: Bold, 24px+
Subheading: Semibold, 18-20px
Body: Regular, 14-16px
Caption: Regular, 12px, muted
```

## Dark Mode

### Implementation
```
Dark mode uses 'dark' class prefix
Example: dark:bg-slate-800
Toggle: next-themes provider
```

### Color Adjustments
```
White → Slate-950/900
Slate-100 → Slate-800
Borders → Darker shades
Shadows → Lighter/removed
Text → Invert contrast
```

## Forms

### Form Elements
```
Input, Textarea, Select:
  - Border: 1px solid #e2e8f0
  - Padding: 8px 12px
  - Border-radius: 6px
  - Font: 14px
  - Focus: ring-2 ring-blue-500

Checkbox, Radio:
  - Size: 18px × 18px
  - Color: blue when checked
  - Border-radius: checkbox 4px, radio 50%
```

### Form Layout
```
Spacing between fields: 16px
Label to input: 8px
Helper text size: 12px
Error message: 12px, red color
```

## Lists & Tables

### List Items
```
Padding: 12px 16px
Border-bottom: 1px solid #e5e7eb
Hover: bg-slate-50
```

### Tables
```
Header: font-semibold, bg-slate-100
Rows: padding 12px 16px
Borders: 1px solid #e5e7eb
Hover row: bg-slate-50
```

## Best Practices

✅ **Do:**
- Use the color palette consistently
- Follow spacing scales
- Test dark mode rendering
- Ensure sufficient color contrast
- Use semantic colors for states
- Keep animations subtle
- Test on multiple devices
- Follow accessibility guidelines

❌ **Don't:**
- Mix multiple color schemes
- Use arbitrary spacing values
- Ignore dark mode support
- Create low-contrast text
- Over-animate interactions
- Assume desktop-only usage
- Skip focus states
- Use placeholder text as labels

## Implementation Tips

### Gradient Buttons
```jsx
className="bg-gradient-to-r from-blue-500 to-emerald-500 text-white hover:opacity-90"
```

### Cards
```jsx
className="border-slate-200 dark:border-slate-800 rounded-xl p-6 hover:shadow-lg transition-all"
```

### Responsive Grid
```jsx
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
```

### Alert Styling
```jsx
className="p-4 rounded-lg border flex gap-2 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800"
```

---

**Remember**: Consistency is key. Use this guide as your single source of truth for all styling decisions.
