# 🍃 NutriPlan — Premium Nutrition & Meal Planner

<div align="center">

![NutriPlan](https://img.shields.io/badge/NutriPlan-Nutrition%20Planner-10b981?style=for-the-badge&logo=leaflet&logoColor=white)
![Version](https://img.shields.io/badge/Version-1.0.0-6366f1?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-f59e0b?style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

**A premium, client-side single-page web application for intelligent meal planning, nutrition analysis, calorie calculation, healthy recipe browsing, and automated grocery list generation.**

[Live Demo](#getting-started) · [Features](#-features) · [Architecture](#-architecture) · [How It Works](#-how-it-works)

</div>

---

## 📋 Table of Contents

- [Features](#-features)
- [Screenshots & UI](#-screenshots--ui)
- [Architecture](#-architecture)
- [Application Flow](#-application-flow)
- [Module Breakdown](#-module-breakdown)
- [How It Works](#-how-it-works)
  - [Calorie Calculator Engine](#1-calorie--macro-calculator)
  - [Meal Analyzer Engine](#2-natural-language-meal-analyzer)
  - [Weekly Planner System](#3-weekly-meal-planner)
  - [Healthy Suggestions Library](#4-healthy-recipe-suggestions)
  - [Grocery List Generator](#5-automated-grocery-list-generator)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [Data Flow Diagrams](#-data-flow-diagrams)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

| Feature | Description |
|---|---|
| 🎯 **Calorie & Macro Calculator** | Uses the Mifflin-St Jeor equation to calculate BMR, TDEE, and personalized macro targets based on age, gender, weight, height, activity level, and fitness goal |
| 🔬 **Natural Language Meal Analyzer** | Type ingredients in plain text (e.g., *"150g chicken breast, 2 eggs"*) and get an instant per-ingredient and total nutritional breakdown |
| 📅 **Weekly Meal Planner** | Drag-and-drop style weekly grid (Mon–Sun × Breakfast/Lunch/Dinner/Snacks) with per-day and per-slot calorie/macro tracking |
| 🥗 **Healthy Recipe Suggestions** | 8+ curated nutrient-dense recipes with full instructions, filterable by High Protein, Low Carb, Vegan, Keto, and Under 500 kcal |
| 🛒 **Automated Grocery List** | Auto-generates a categorized shopping checklist from all planned meals, with quantity aggregation and custom item support |
| 📊 **Interactive Dashboard** | Real-time calorie progress ring, macronutrient bars, and today's meal overview at a glance |
| 💾 **Persistent Storage** | All data (profile, meal plans, grocery lists) persists in `localStorage` — no account or server needed |
| 🌙 **Premium Dark UI** | Glassmorphic design with smooth micro-animations, responsive layout, and modern Inter typography |

---

## 🏗️ Architecture

### High-Level System Architecture

```mermaid
graph TB
    subgraph "🖥️ Client-Side SPA"
        A["index.html<br/><i>Entry Point & DOM Structure</i>"] --> B["style.css<br/><i>Design System & Components</i>"]
        A --> C["app.js<br/><i>Core Application Engine</i>"]
    end

    subgraph "📦 App Engine (app.js)"
        C --> D["State Manager<br/><i>localStorage sync</i>"]
        C --> E["Calorie Calculator<br/><i>Mifflin-St Jeor</i>"]
        C --> F["Meal Analyzer<br/><i>NLP Parser + DB</i>"]
        C --> G["Recipe Library<br/><i>8+ Curated Recipes</i>"]
        C --> H["Planner Controller<br/><i>7-Day × 4-Slot Grid</i>"]
        C --> I["Grocery Compiler<br/><i>Ingredient Aggregator</i>"]
    end

    subgraph "💾 Persistence"
        D <-->|"JSON serialize/deserialize"| J["localStorage<br/><i>Browser Storage</i>"]
    end

    subgraph "🎨 External Assets"
        K["Google Fonts<br/><i>Inter typeface</i>"]
        L["Lucide Icons<br/><i>SVG icon library</i>"]
    end

    A --> K
    A --> L

    style A fill:#10b981,stroke:#059669,color:#fff
    style B fill:#6366f1,stroke:#4f46e5,color:#fff
    style C fill:#f59e0b,stroke:#d97706,color:#fff
    style J fill:#ef4444,stroke:#dc2626,color:#fff
```

---

## 🔄 Application Flow

### Complete User Workflow

```mermaid
flowchart TD
    START([🏠 User Opens App]) --> DASH[📊 Dashboard View]
    
    DASH --> CALC_BTN{Update Goal?}
    DASH --> PLAN_BTN{Plan Today?}
    DASH --> NAV{Navigate To...}

    CALC_BTN -->|Yes| CALC["⚙️ Calorie Calculator"]
    PLAN_BTN -->|Yes| PLANNER["📅 Weekly Planner"]
    
    NAV -->|Recipes| RECIPES["🥗 Healthy Suggestions"]
    NAV -->|Analyzer| ANALYZER["🔬 Meal Analyzer"]
    NAV -->|Grocery| GROCERY["🛒 Grocery List"]

    %% Calculator Flow
    CALC --> INPUT_METRICS["Enter: Gender, Age,<br/>Height, Weight"]
    INPUT_METRICS --> SELECT_ACTIVITY["Select Activity Level<br/><i>Sedentary → Super Active</i>"]
    SELECT_ACTIVITY --> SELECT_GOAL["Select Fitness Goal<br/><i>Fat Loss → Bulk</i>"]
    SELECT_GOAL --> SELECT_MACRO["Choose Macro Split<br/><i>Balanced / High Protein / Keto</i>"]
    SELECT_MACRO --> CALC_ENGINE["🧮 Mifflin-St Jeor Engine<br/>BMR → TDEE → Target"]
    CALC_ENGINE --> SAVE_PROFILE["💾 Save Profile"]
    SAVE_PROFILE --> DASH

    %% Analyzer Flow
    ANALYZER --> TYPE_MEAL["Type Ingredients<br/><i>e.g. 150g chicken, 2 eggs</i>"]
    TYPE_MEAL --> PARSE["🔍 NLP Parser Engine"]
    PARSE --> MATCH_DB["Match Against<br/>60+ Ingredient DB"]
    MATCH_DB --> SHOW_TABLE["📋 Show Breakdown Table<br/>+ Totals"]
    SHOW_TABLE --> ADD_TO_PLAN{"Add to<br/>Planner?"}
    ADD_TO_PLAN -->|Yes| SELECT_SLOT["Select Day + Meal Slot"]
    SELECT_SLOT --> PLANNER
    ADD_TO_PLAN -->|No| ANALYZER

    %% Recipe Flow
    RECIPES --> FILTER["Filter: High Protein /<br/>Vegan / Keto / Low Carb"]
    FILTER --> BROWSE["Browse Recipe Cards"]
    BROWSE --> VIEW_DETAIL["View Recipe Details<br/><i>Ingredients + Steps</i>"]
    VIEW_DETAIL --> ADD_RECIPE{"Add to Plan?"}
    ADD_RECIPE -->|Yes| PLANNER
    ADD_RECIPE -->|No| RECIPES

    %% Planner Flow
    PLANNER --> MANAGE["Add / Remove Meals<br/>per Day × Slot"]
    MANAGE --> AUTO_TOTALS["Auto-Calculate<br/>Daily Totals"]
    AUTO_TOTALS --> DASH

    %% Grocery Flow
    MANAGE --> COMPILE["🔄 Compile Ingredients<br/>from All Planned Meals"]
    COMPILE --> GROCERY
    GROCERY --> GROUP_ITEMS["Group by Category<br/><i>Produce, Meat, Dairy, Pantry</i>"]
    GROUP_ITEMS --> CHECKLIST["✅ Interactive Checklist"]
    CHECKLIST --> PRINT["🖨️ Print / Export"]

    style START fill:#10b981,stroke:#059669,color:#fff
    style CALC_ENGINE fill:#f59e0b,stroke:#d97706,color:#fff
    style PARSE fill:#6366f1,stroke:#4f46e5,color:#fff
    style COMPILE fill:#ef4444,stroke:#dc2626,color:#fff
```

---

## 🧩 Module Breakdown

### Data Layer Architecture

```mermaid
graph LR
    subgraph "📊 Application State"
        S["state object"]
        S --> UP["userProfile<br/><i>gender, age, height, weight<br/>activity, goal, macroPreset<br/>targets: {cal, prot, carbs, fats}</i>"]
        S --> WP["weeklyPlan<br/><i>monday...sunday ×<br/>breakfast, lunch, dinner, snacks<br/>→ Array of meal items</i>"]
        S --> CG["customGroceryItems<br/><i>Manual additions<br/>with checked state</i>"]
    end

    subgraph "📚 Static Databases"
        RDB["RECIPES_DB<br/><i>8 curated recipes<br/>with ingredients,<br/>instructions, macros</i>"]
        IDB["INGREDIENTS_DB<br/><i>60+ items with<br/>cal/prot/carb/fat<br/>per standard qty</i>"]
    end

    subgraph "💾 Persistence"
        LS["localStorage<br/><i>nutriplan_app_state</i>"]
    end

    S <-->|"loadState() /<br/>saveState()"| LS

    style S fill:#10b981,stroke:#059669,color:#fff
    style LS fill:#ef4444,stroke:#dc2626,color:#fff
    style RDB fill:#6366f1,stroke:#4f46e5,color:#fff
    style IDB fill:#f59e0b,stroke:#d97706,color:#fff
```

---

## 🔧 How It Works

### 1. Calorie & Macro Calculator

The calculator uses the **Mifflin-St Jeor Equation**, the gold-standard formula recommended by the Academy of Nutrition and Dietetics:

```
Male BMR   = (10 × weight_kg) + (6.25 × height_cm) − (5 × age) + 5
Female BMR = (10 × weight_kg) + (6.25 × height_cm) − (5 × age) − 161
```

**Activity Multipliers** convert BMR → TDEE:

| Level | Multiplier | Description |
|---|---|---|
| Sedentary | 1.20 | Desk job, minimal movement |
| Lightly Active | 1.375 | Exercise 1-3 days/week |
| Moderately Active | 1.55 | Exercise 3-5 days/week |
| Very Active | 1.725 | Exercise 6-7 days/week |
| Super Active | 1.90 | Physical job + 2× daily training |

**Goal Adjustments** apply a caloric surplus or deficit:

| Goal | Adjustment |
|---|---|
| Aggressive Fat Loss | TDEE × 0.80 (−20%) |
| Mild Weight Loss | TDEE × 0.90 (−10%) |
| Maintain Weight | TDEE × 1.00 |
| Lean Muscle Gain | TDEE × 1.10 (+10%) |
| Aggressive Bulk | TDEE × 1.20 (+20%) |

**Macro Split Presets** divide calories into protein, carbs, and fats:

| Preset | Carbs | Protein | Fats |
|---|---|---|---|
| Balanced | 40% | 30% | 30% |
| High Protein | 35% | 40% | 25% |
| Low Carb / Keto | 10% | 30% | 60% |

> **Conversion**: Protein & Carbs = 4 kcal/g, Fats = 9 kcal/g

---

### 2. Natural Language Meal Analyzer

The analyzer parses free-text ingredient descriptions and matches them against a local database of **60+ common foods**.

```mermaid
flowchart LR
    A["Raw Text Input<br/><i>'150g chicken breast,<br/>2 eggs, 1 tbsp olive oil'</i>"] --> B["Line Splitter<br/><i>Split by newline or comma</i>"]
    B --> C["Regex Quantity<br/>Extractor<br/><i>Number + Unit + Name</i>"]
    C --> D["Fuzzy DB Matcher<br/><i>Exact → Partial<br/>keyword search</i>"]
    D --> E{"Match<br/>Found?"}
    E -->|Yes| F["Scale Nutrition<br/><i>qty × (per 100g or<br/>per unit values)</i>"]
    E -->|No| G["Fallback Estimate<br/><i>80 kcal/portion</i>"]
    F --> H["Sum Totals<br/><i>Calories, P, C, F</i>"]
    G --> H
    H --> I["📋 Results Table<br/>+ Summary Cards"]

    style A fill:#6366f1,stroke:#4f46e5,color:#fff
    style D fill:#10b981,stroke:#059669,color:#fff
    style H fill:#f59e0b,stroke:#d97706,color:#fff
```

**Supported Input Formats:**
- `150g chicken breast` — grams-based weight
- `2 eggs` — count-based portions
- `1 tbsp olive oil` — tablespoon measures
- `1 cup brown rice` — cup measures
- `1 medium banana` — descriptive sizes
- `1/2 avocado` — fraction support

**Ingredient Database Categories:**

| Category | Example Items | Count |
|---|---|---|
| 🥩 Meat & Seafood | Chicken breast, Salmon, Beef, Turkey, Tofu | 6 |
| 🥚 Dairy & Alternatives | Eggs, Milk, Greek yogurt, Cheese, Butter | 9 |
| 🍞 Bakery / Grains | Rice, Oats, Quinoa, Bread | 8 |
| 🫒 Pantry | Olive oil, Peanut butter, Honey, Soy sauce | 7 |
| 🥬 Produce | Avocado, Banana, Spinach, Broccoli, Sweet potato | 13 |

---

### 3. Weekly Meal Planner

A full 7-day × 4-slot calendar grid system:

```
┌──────────┬────────────┬────────────┬────────────┬────────────┐
│   Day    │ Breakfast  │   Lunch    │   Dinner   │  Snacks    │
├──────────┼────────────┼────────────┼────────────┼────────────┤
│ Monday   │ [meals...] │ [meals...] │ [meals...] │ [meals...] │
│ Tuesday  │ [meals...] │ [meals...] │ [meals...] │ [meals...] │
│ Wednesday│ [meals...] │ [meals...] │ [meals...] │ [meals...] │
│ Thursday │ [meals...] │ [meals...] │ [meals...] │ [meals...] │
│ Friday   │ [meals...] │ [meals...] │ [meals...] │ [meals...] │
│ Saturday │ [meals...] │ [meals...] │ [meals...] │ [meals...] │
│ Sunday   │ [meals...] │ [meals...] │ [meals...] │ [meals...] │
└──────────┴────────────┴────────────┴────────────┴────────────┘
```

**Key Actions:**
- ➕ **Add meals** from Recipes library or Analyzer results
- ❌ **Remove individual items** from any slot
- 📋 **Copy previous day's meals** to today
- 🗑️ **Clear entire plan** to start fresh
- 📊 **Auto-calculated daily totals** (calories + macros per day)

---

### 4. Healthy Recipe Suggestions

**8 curated, nutritionist-approved recipes** spanning all meal categories:

| # | Recipe | Category | Calories | Protein | Tags |
|---|---|---|---|---|---|
| 1 | Avocado Toast with Poached Eggs | Breakfast | 420 kcal | 18g | Low Carb |
| 2 | Grilled Garlic Herb Salmon | Dinner | 520 kcal | 42g | High Protein, Keto |
| 3 | High-Protein Berry Oats | Breakfast | 395 kcal | 26g | Vegan, High Protein |
| 4 | Mediterranean Chickpea Salad | Lunch | 460 kcal | 15g | Vegan |
| 5 | Turkey Sweet Potato Hash | Lunch | 480 kcal | 34g | High Protein |
| 6 | Creamy Garlic Chicken | Dinner | 590 kcal | 48g | High Protein, Keto |
| 7 | Crispy Sesame Tofu Stir Fry | Lunch | 380 kcal | 18g | Vegan |
| 8 | Classic Beef & Rice Bowl | Lunch | 630 kcal | 44g | High Protein |

**Filter Options:** All Recipes · High Protein · Low Carb · Vegan · Keto · Under 500 kcal

Each recipe includes: full ingredient list, step-by-step instructions, macro breakdown, prep time, and difficulty level.

---

### 5. Automated Grocery List Generator

```mermaid
flowchart TD
    A["📅 Weekly Planner<br/><i>All 7 days × 4 slots</i>"] --> B["🔄 Ingredient Scanner<br/><i>Loop through every<br/>planned meal item</i>"]
    B --> C{"Has structured<br/>ingredients?"}
    C -->|"Yes (Recipe)"| D["Extract ingredient list<br/><i>name, qty, unit, category</i>"]
    C -->|"No (Custom)"| E["Add as 1× serving<br/>with food name"]
    D --> F["🧮 Quantity Aggregator<br/><i>Merge duplicates,<br/>sum quantities</i>"]
    E --> F
    F --> G["📂 Category Grouper"]
    G --> H["🥬 Produce"]
    G --> I["🥩 Meat & Seafood"]
    G --> J["🥚 Dairy & Eggs"]
    G --> K["🍞 Bakery"]
    G --> L["🫒 Pantry / Other"]
    H & I & J & K & L --> M["✅ Interactive Checklist<br/><i>Check off items,<br/>add custom entries,<br/>clear checked, print</i>"]

    style A fill:#6366f1,stroke:#4f46e5,color:#fff
    style F fill:#10b981,stroke:#059669,color:#fff
    style M fill:#f59e0b,stroke:#d97706,color:#fff
```

**Key Features:**
- 🔄 **Auto-aggregates** duplicate ingredients across all meals (e.g., 3 recipes with eggs → "Eggs: 7 large")
- 📂 **Category grouping** for efficient shopping (Produce, Meat, Dairy, Bakery, Pantry)
- ✏️ **Custom items** — manually add non-food items (e.g., Coffee, Toothpaste)
- ✅ **Check-off persistence** — checked items stay checked across page refreshes
- 🖨️ **Print-friendly** — browser print support for paper shopping lists

---

## 💻 Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Structure** | HTML5 | Semantic page layout & accessibility |
| **Styling** | Vanilla CSS3 | Glassmorphic design system with CSS custom properties |
| **Logic** | Vanilla JavaScript (ES6+) | State management, DOM manipulation, calculation engines |
| **Typography** | [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts | Modern, clean sans-serif typeface |
| **Icons** | [Lucide](https://lucide.dev/) | Lightweight SVG icon library |
| **Storage** | localStorage API | Client-side JSON data persistence |

> **Zero dependencies. No build tools. No frameworks. Pure HTML/CSS/JS.**

---

## 🚀 Getting Started

### Prerequisites

- Any modern web browser (Chrome, Firefox, Edge, Safari)
- (Optional) Python 3.x or Node.js for local dev server

### Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/NutriPlan.git
cd NutriPlan

# 2. Start a local development server (choose one)

# Option A: Python
python -m http.server 8000

# Option B: Node.js
npx serve .

# 3. Open in browser
# Navigate to http://localhost:8000
```

### Or simply open `index.html` directly in your browser — no server required!

---

## 📁 Project Structure

```
NutriPlan/
├── index.html          # Main HTML entry point (SPA skeleton)
├── style.css           # Complete design system & responsive styles
├── app.js              # Core application engine (1,500+ lines)
│   ├── RECIPES_DB      # 8 curated healthy recipes with full details
│   ├── INGREDIENTS_DB  # 60+ foods with nutrition data per unit
│   ├── State Manager   # localStorage load/save + reactive state
│   ├── Calculator      # Mifflin-St Jeor BMR/TDEE engine
│   ├── Meal Parser     # Natural language ingredient analyzer
│   ├── Planner         # Weekly grid renderer & actions
│   ├── Recipe UI       # Filter, search, detail modal controllers
│   ├── Grocery Engine  # Ingredient compiler & checklist manager
│   └── Toast System    # Notification display manager
├── .gitignore          # Git exclusion rules
└── README.md           # This documentation file
```

---

## 📐 Data Flow Diagrams

### State Synchronization Lifecycle

```mermaid
sequenceDiagram
    participant User
    participant UI as DOM / UI
    participant Engine as App Engine
    participant State as State Object
    participant LS as localStorage

    User->>UI: Opens app
    UI->>Engine: DOMContentLoaded
    Engine->>LS: loadState()
    LS-->>State: Hydrate from JSON
    Engine->>UI: renderDashboard()

    User->>UI: Adjusts calculator sliders
    UI->>Engine: input event → triggerLiveCalculation()
    Engine->>State: Update userProfile.targets
    Engine->>UI: Update BMR/TDEE/macro displays

    User->>UI: Clicks "Save Profile"
    UI->>Engine: saveState()
    Engine->>LS: JSON.stringify(state)
    Engine->>UI: Navigate to Dashboard
    Engine->>UI: renderDashboard() with new targets

    User->>UI: Adds recipe to planner
    UI->>Engine: addRecipeToPlanDirect()
    Engine->>State: Push to weeklyPlan[day][slot]
    Engine->>LS: saveState()
    Engine->>UI: showToast("Added!")

    User->>UI: Opens Grocery tab
    UI->>Engine: compileGroceryList()
    Engine->>State: Scan all weeklyPlan entries
    Engine-->>UI: Grouped & aggregated checklist
```

---

## 🤝 Contributing

Contributions are welcome! Here's how to get started:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Ideas for Contributions

- [ ] Add more recipes to the suggestions library
- [ ] Implement a dark/light theme toggle
- [ ] Add calorie tracking charts with Chart.js
- [ ] Export meal plans as PDF
- [ ] Add barcode scanner for packaged foods
- [ ] Implement drag-and-drop for planner slots

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

**Built with ❤️ for health-conscious individuals everywhere**

⭐ Star this repo if you found it useful!

</div>
