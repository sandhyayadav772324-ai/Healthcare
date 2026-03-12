# Architecture & Flow Diagrams

## Application Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    AI HEALTH COMPANION                      │
│                    React.js Frontend                        │
└─────────────────────────────────────────────────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        │                   │                   │
    ┌───▼────┐          ┌──▼──┐           ┌──▼──┐
    │ Router │          │ API │           │Data │
    │ (17    │          │Clnt │           │Base │
    │Pages)  │          │     │           │Mock │
    └────────┘          └─────┘           └─────┘
        │
        ├─ Components
        │  └─ Sidebar
        │  └─ UI (30+)
        │  └─ Layouts
        │
        └─ Pages (17)
           ├─ Authentication
           ├─ Health Management
           ├─ Medical Records
           ├─ Wellness
           └─ Profile
```

---

## Technology Stack

```
┌──────────────────────────────────────────────────────────────┐
│                     FRONTEND STACK                           │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  UI Layer          Component Layer      Data Layer          │
│  ─────────         ──────────────       ──────────          │
│  • React 18        • Shadcn (30+)       • useState           │
│  • TypeScript      • Lucide Icons       • localStorage       │
│  • Tailwind CSS    • Custom (4)         • Mock Data          │
│                                                              │
│  Charts            Forms                Navigation          │
│  ──────            ─────                ──────────          │
│  • Recharts (6)    • React HF           • React Router       │
│  • Area            • Zod Validation     • Sidebar            │
│  • Line            • Error Handling     • NavLink            │
│  • Pie                                  • useNavigate        │
│  • Bar                                                       │
│  • Progress                                                  │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

## Page Structure

```
Index (Landing)
├─ Header with nav
├─ Hero section
├─ 6 Feature cards
└─ Footer

Authentication
├─ Login Page
│  ├─ Email input
│  ├─ Password input
│  ├─ Form validation
│  └─ Toast feedback
│
└─ Signup Page
   ├─ Name, email, password
   ├─ Age, gender selection
   ├─ Medical info textarea
   ├─ Password confirmation
   └─ localStorage save

Dashboard
├─ Welcome banner
├─ 7 Health stat cards
├─ Chart section
│  ├─ Health trend (Area)
│  ├─ Stress levels (Line)
│  ├─ Mood dist (Pie)
│  └─ Recent reports (List)
├─ 10-item tools grid
│  └─ Quick links
└─ Quick action buttons

Health Management
├─ Disease Prediction
│  ├─ Input form (7 fields)
│  ├─ BMI calculator
│  └─ 3 risk predictions
│
├─ Medical Reports
│  ├─ File upload
│  ├─ Report list
│  └─ AI analysis
│
├─ Prescriptions
│  ├─ Medicine list
│  ├─ Add medicine form
│  ├─ Drug interactions
│  └─ Allergy alerts
│
└─ Lifestyle
   ├─ Exercise section
   ├─ Nutrition section
   ├─ Mindfulness section
   └─ Health tips

Wellness
├─ Mental Health
│  ├─ 4 Resource cards
│  └─ Crisis hotline
│
├─ Mood Tracker
│  ├─ Emoji selector
│  └─ Weekly chart
│
├─ Meditation
│  ├─ 6 Exercises
│  ├─ Duration/level
│  └─ Play buttons
│
├─ Stress Analysis
│  ├─ Hourly chart
│  ├─ Peak detection
│  └─ Recommendations
│
└─ Chatbot
   ├─ Message history
   ├─ Input field
   └─ Bot responses

Medical Tools
├─ Doctor Referral
│  ├─ Doctor cards
│  ├─ Ratings/reviews
│  └─ Booking button
│
├─ Drug Checker
│  ├─ Search interface
│  ├─ Drug cards
│  └─ Warnings
│
└─ Allergy Detection
   ├─ Allergen list
   ├─ Risk badges
   └─ Precautions

Profile
├─ Profile header
├─ Personal info edit
├─ Medical info edit
└─ Save button
```

---

## User Journey Flow

```
┌─────────┐
│ Landing │
└────┬────┘
     │
     ├─→ Read Features
     │
     └─→ Login / Signup
         │
    ┌────┴─────────────────────┐
    │                          │
┌───▼────┐              ┌──────▼──┐
│ Login   │              │ Signup  │
│         │              │         │
│Email    │              │Name     │
│Password │              │Email    │
│         │              │Password │
│Sign In  │              │Health   │
│  ↓      │              │Info     │
└───┬────┘              │Sign Up  │
    │                   │  ↓      │
    └───────┬───────────┘
            │
        ┌───▼──────────────────────────┐
        │    Main Dashboard            │
        │ (Welcome, charts, tools)     │
        └───┬──────────────────────────┘
            │
    ┌───────┼────────────────────────────────┐
    │       │                                │
┌───▼──┐ ┌─▼────────┐ ┌──────────┐ ┌──────▼─┐
│Health│ │  Health  │ │Wellness  │ │Medical │
│Plan  │ │Management│ │          │ │Tools   │
│      │ │          │ │          │ │        │
│      │ ├─Disease  │ ├─Mental   │ ├─Doctor │
│      │ │Predict   │ │Health    │ │Referral│
│      │ │          │ │          │ │        │
│      │ ├─Medical  │ ├─Mood     │ ├─Drug   │
│      │ │Reports   │ │Tracker   │ │Checker │
│      │ │          │ │          │ │        │
│      │ ├─Rx       │ ├─Medit.   │ ├─Allergy│
│      │ │          │ │          │ │        │
│      │ ├─Lifestyle├─┼─Stress   │ │        │
│      │ │          │ │Analysis  │ │        │
│      │ │          │ └──────────┘ │        │
│      │ │          │              │        │
│      │ ├─Chatbot  │              │ Chatbot│
│      │ │          │              │        │
│      │ └──────────┘              └────────┘
└──────┘
    │
    └─→ Profile (Edit Info)
        │
        └─→ Logout
            │
            └─→ Login Page (cycle)
```

---

## Component Hierarchy

```
<App>
  ├─ <Router>
  │  └─ <Routes>
  │     ├─ <Route path="/" element={<Index />} />
  │     ├─ <Route path="/login" element={<Login />} />
  │     ├─ <Route path="/signup" element={<Signup />} />
  │     ├─ <Route path="/dashboard">
  │     │  ├─ <DashboardLayout>
  │     │  │  ├─ <AppSidebar />
  │     │  │  └─ <Dashboard />
  │     │  └─ </DashboardLayout>
  │     ├─ ... (14 more protected routes)
  │     └─ <Route path="*" element={<NotFound />} />
  │  └─ </Routes>
  └─ </Router>

<DashboardLayout>
  ├─ <AppSidebar>
  │  ├─ Logo section
  │  ├─ Menu groups (3)
  │  │  ├─ Menu items
  │  │  ├─ NavLinks
  │  │  └─ Icons
  │  └─ Footer
  │     ├─ User info
  │     └─ Logout button
  │
  └─ <main>
     └─ Page content
        ├─ Headers
        ├─ Cards
        ├─ Forms
        ├─ Charts
        └─ Buttons

<Dashboard />
  ├─ Welcome banner
  ├─ Stats grid
  │  └─ 7x Card
  │     ├─ Icon
  │     ├─ Title
  │     └─ Value
  ├─ Charts section
  │  ├─ AreaChart
  │  ├─ LineChart
  │  ├─ PieChart
  │  └─ Reports list
  ├─ Tools grid
  │  └─ 10x Card
  │     ├─ Icon
  │     ├─ Title
  │     ├─ Description
  │     └─ Link
  └─ Quick actions
     └─ 3x Button
```

---

## Data Flow

```
User Action (Click, Type, etc)
  │
  ├─→ Event Handler
  │   └─→ State Update (useState)
  │       │
  │       ├─→ Re-render component
  │       │   └─→ Update DOM
  │       │
  │       └─→ Side Effects (useEffect)
  │           ├─→ Fetch API data (future)
  │           ├─→ Save localStorage
  │           └─→ Form validation
  │
  └─→ Display Changes
      ├─→ Form update
      ├─→ Chart re-render
      ├─→ Toast notification
      └─→ Navigation

Example: Disease Prediction Flow
────────────────────────────────
1. User fills form (age, weight, BP, etc)
   └─→ onChange handler updates state

2. User clicks "Predict" button
   └─→ onClick handler
       ├─→ Validate form data
       ├─→ Calculate BMI
       ├─→ Calculate disease risks
       └─→ Update predictions state

3. Component re-renders with results
   ├─→ Show risk percentages
   ├─→ Color-code by severity
   ├─→ Display recommendations
   └─→ Show chart visualization
```

---

## API Integration Pattern (Future)

```
Frontend                    Backend
─────────                   ───────

User Login Form
    │
    ├─→ Validate locally
    │
    └─→ API Client
        │
        ├─→ POST /auth/login
        │   {email, password}
        │
        └─→ API Endpoint
            │
            ├─→ Validate credentials
            ├─→ Check database
            ├─→ Generate JWT token
            │
            └─→ Response
                {
                  token: "jwt...",
                  user: {...}
                }
                │
                └─→ Frontend receives
                    ├─→ Save token (localStorage)
                    ├─→ Save user info
                    ├─→ Show success toast
                    └─→ Redirect to dashboard

GET Protected Resource
────────────────────
1. App requests /api/users/profile
2. Add Authorization header
   └─→ "Bearer {token}"
3. Backend validates token
4. Return user data
5. Update component state
```

---

## State Management Pattern

```
Component State (useState)
──────────────────────────

Dashboard.tsx
├─ const [user, setUser] = useState(initialUser)
│  └─ useEffect → fetch user from localStorage
│
└─ Return JSX with user data
   └─ Re-render when user changes

DiseasePrediction.tsx
├─ const [formData, setFormData] = useState({...})
├─ const [submitted, setSubmitted] = useState(false)
├─ const [predictions, setPredictions] = useState({...})
│
├─ handleChange → update formData
├─ handleSubmit → calculate predictions
│
└─ Conditional rendering based on state

Profile.tsx
├─ const [user, setUser] = useState(loadFromLS)
├─ const [formData, setFormData] = useState(user)
├─ const [editing, setEditing] = useState(false)
│
├─ handleEdit → toggle editing mode
├─ handleChange → update formData
├─ handleSave → update state & localStorage
│
└─ Render form (enabled/disabled) based on editing
```

---

## Responsive Breakpoint Strategy

```
Mobile First Approach
────────────────────

Default (< 768px)           md: (≥ 768px)           lg: (≥ 1024px)
────────────────            ────────────            ─────────────

┌────────────────┐          ┌──────────────┐       ┌──────────────┐
│    1 Column    │          │  2 Columns   │       │  3 Columns   │
│                │          │              │       │              │
│  ┌──────────┐  │          │ ┌────┐┌────┐│       │ ┌──┐┌──┐┌──┐ │
│  │   Card   │  │          │ │Card││Card││       │ │C ││C ││C │ │
│  └──────────┘  │          │ └────┘└────┘│       │ └──┘└──┘└──┘ │
│                │          │ ┌────┐┌────┐│       │ ┌──┐┌──┐┌──┐ │
│  ┌──────────┐  │          │ │Card││Card││       │ │C ││C ││C │ │
│  │   Card   │  │          │ └────┘└────┘│       │ └──┘└──┘└──┘ │
│  └──────────┘  │          └──────────────┘       └──────────────┘
│                │
│  ┌──────────┐  │          Sidebar visible        Sidebar
│  │   Card   │  │          2-panel layout         persistent
│  └──────────┘  │          Touch-friendly         Desktop UX
│                │
│  Sidebar       │          Sideb. collapsible
│  hidden        │          Hamburger menu
│  Hamburger     │          Optimized for medium
│  menu          │          screens
│                │
└────────────────┘

Implementation
──────────────
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {items.map(item => (
    <Card key={item.id}>{item.name}</Card>
  ))}
</div>
```

---

## Color System

```
Primary Colors
──────────────
Blue (#3b82f6)                    Emerald (#10b981)
│                                 │
├─ Button backgrounds             ├─ Success states
├─ Links                          ├─ Positive actions
├─ Focus states                   ├─ Health indicators
└─ Sidebar highlights             └─ Wellness themes

Semantic Colors
──────────────
Red (#ef4444)              Yellow (#f59e0b)
│                          │
├─ Errors                  ├─ Warnings
├─ Danger actions          ├─ Alerts
├─ High risk               └─ Cautions
└─ Alerts

Gray Scale (#64748b)       Purple (#a855f7)
│                          │
├─ Text                    ├─ Accents
├─ Borders                 ├─ Highlights
├─ Backgrounds             └─ Special features
└─ Disabled states

Dark Mode
─────────
Light mode:  White bg, Dark text
Dark mode:   Dark bg, Light text
Neutral:     Gray tones (works both)
```

---

## Authentication Flow

```
Unauthenticated User
│
└─→ Lands on / (Index)
   │
   ├─→ Clicks "Login"
   │  └─→ Navigate to /login
   │     └─→ <Login />
   │        ├─ Email input
   │        ├─ Password input
   │        └─ Sign in button
   │           │
   │           ├─ Validation
   │           ├─ API call (mock)
   │           ├─ Save token to localStorage
   │           └─ Navigate to /dashboard
   │
   └─→ Clicks "Sign Up"
      └─→ Navigate to /signup
         └─→ <Signup />
            ├─ Name input
            ├─ Email input
            ├─ Password input
            ├─ Health info
            └─ Create account button
               │
               ├─ Validation
               ├─ Save user data
               ├─ Save token
               └─ Navigate to /dashboard

Authenticated User
│
└─→ /dashboard renders
   │
   ├─→ Check localStorage for token
   │  └─ Token exists = show dashboard
   │     Token missing = redirect to /login
   │
   └─→ Access all protected routes
      ├─ Disease Prediction
      ├─ Medical Reports
      ├─ Profile
      ├─ Prescriptions
      └─ etc.

Logout
│
└─→ Click logout button
   ├─ Clear localStorage
   ├─ Clear all state
   └─ Redirect to /login
```

---

## Error Handling Pattern

```
Try-Catch Flow
──────────────

User Action
  │
  └─→ Try Block
      ├─→ Validate input
      ├─→ Process data
      ├─→ API call
      └─→ Update state
      
      ✓ Success
        ├─→ Show success toast
        ├─→ Update UI
        └─→ Maybe redirect
      
      ✗ Error
        └─→ Catch Block
            ├─→ Log error
            ├─→ Show error toast
            ├─→ Set error state
            └─→ Keep form filled

Toast Notification
──────────────────
Success          Error            Warning
│                │                │
├─ Green bg      ├─ Red bg        ├─ Yellow bg
├─ Green border  ├─ Red border    ├─ Amber border
├─ Checkmark     ├─ X icon        ├─ ! icon
└─ Auto dismiss  └─ Persistent    └─ Auto dismiss
   (3s)             until click       (4s)
```

---

## File Organization

```
Frontend copy/
│
├─ src/                          # Source code
│  │
│  ├─ pages/                    # Page components (17)
│  │  ├─ Index.tsx
│  │  ├─ Dashboard.tsx
│  │  ├─ ...
│  │  └─ NotFound.tsx
│  │
│  ├─ components/               # Reusable components
│  │  ├─ AppSidebar.tsx        # Main nav
│  │  ├─ DashboardLayout.tsx   # Layout wrapper
│  │  ├─ NavLink.tsx           # Nav item
│  │  └─ ui/                   # Shadcn components
│  │     ├─ button.tsx
│  │     ├─ card.tsx
│  │     └─ ... (27 more)
│  │
│  ├─ hooks/                   # React hooks
│  │  ├─ use-mobile.tsx
│  │  └─ use-toast.ts
│  │
│  ├─ lib/                     # Utilities
│  │  └─ utils.ts
│  │
│  ├─ App.tsx                  # Router & layout
│  ├─ main.tsx                 # Entry point
│  └─ index.css                # Global styles
│
├─ public/                      # Static assets
│  ├─ favicon.ico
│  └─ placeholder.svg
│
├─ Documentation/              # Guides & docs
│  ├─ README_MAIN.md
│  ├─ QUICK_START.md
│  ├─ API_INTEGRATION.md
│  ├─ STYLING_GUIDE.md
│  ├─ DEPLOYMENT.md
│  ├─ TROUBLESHOOTING.md
│  ├─ FEATURE_MATRIX.md
│  └─ PROJECT_COMPLETE.md
│
├─ vite.config.ts             # Build config
├─ tailwind.config.ts         # Tailwind config
├─ tsconfig.json              # TypeScript config
├─ package.json               # Dependencies
└─ README.md                   # Main README
```

---

**Visual diagrams complete! Refer to these for understanding the application architecture, flow, and structure.**
