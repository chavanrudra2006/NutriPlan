/* -------------------------------------------------------------
 * NUTRIPLAN - CLIENT APP ENGINE
 * ------------------------------------------------------------- */

// ==========================================
// 1. DATA DICTIONARIES & DATABASES
// ==========================================

// Healthy recipes suggested in suggestions tab
const RECIPES_DB = [
  {
    id: "rec-1",
    name: "Avocado Toast with Poached Eggs",
    category: "Breakfast",
    calories: 420,
    protein: 18,
    carbs: 24,
    fats: 28,
    prepTime: 12,
    difficulty: "Easy",
    tags: ["low-carb", "under-500"],
    imageText: "🥑🥚🍞",
    ingredients: [
      { name: "Whole wheat bread", qty: 2, unit: "slice(s)", category: "Bakery" },
      { name: "Avocado", qty: 1, unit: "medium", category: "Produce" },
      { name: "Eggs", qty: 2, unit: "large", category: "Dairy & Alternatives" },
      { name: "Cherry tomatoes", qty: 50, unit: "g", category: "Produce" },
      { name: "Olive oil", qty: 1, unit: "tsp", category: "Pantry" }
    ],
    instructions: [
      "Toast the whole wheat bread slices until golden brown.",
      "Mash the avocado in a bowl with a pinch of salt, pepper, and lime juice.",
      "Poach the eggs in simmering water with a splash of vinegar for 3-4 minutes.",
      "Spread the mashed avocado evenly over the toasted bread.",
      "Top with sliced cherry tomatoes and the poached eggs. Drizzle with olive oil and serve."
    ]
  },
  {
    id: "rec-2",
    name: "Grilled Garlic Herb Salmon",
    category: "Dinner",
    calories: 520,
    protein: 42,
    carbs: 12,
    fats: 32,
    prepTime: 20,
    difficulty: "Medium",
    tags: ["high-protein", "low-carb", "keto"],
    imageText: "🐟🧄🍋",
    ingredients: [
      { name: "Salmon fillet", qty: 180, unit: "g", category: "Meat & Seafood" },
      { name: "Asparagus", qty: 150, unit: "g", category: "Produce" },
      { name: "Garlic cloves", qty: 2, unit: "pcs", category: "Produce" },
      { name: "Olive oil", qty: 1.5, unit: "tbsp", category: "Pantry" },
      { name: "Lemon juice", qty: 1, unit: "tbsp", category: "Produce" }
    ],
    instructions: [
      "Preheat grill or grill pan to medium-high heat.",
      "Rub salmon with minced garlic, olive oil, lemon juice, salt, and pepper.",
      "Toss asparagus in a teaspoon of olive oil.",
      "Grill salmon for 4-5 minutes per side until it flakes easily with a fork.",
      "Grill asparagus for 5-7 minutes until tender-crisp. Serve salmon alongside asparagus."
    ]
  },
  {
    id: "rec-3",
    name: "High-Protein Berry Oats",
    category: "Breakfast",
    calories: 395,
    protein: 26,
    carbs: 48,
    fats: 8,
    prepTime: 10,
    difficulty: "Easy",
    tags: ["high-protein", "vegan", "under-500"],
    imageText: "🥣🍓🍌",
    ingredients: [
      { name: "Rolled oats", qty: 60, unit: "g", category: "Bakery" },
      { name: "Plant protein powder", qty: 25, unit: "g", category: "Pantry" },
      { name: "Almond milk", qty: 200, unit: "ml", category: "Dairy & Alternatives" },
      { name: "Mixed berries", qty: 75, unit: "g", category: "Produce" },
      { name: "Chia seeds", qty: 1, unit: "tsp", category: "Pantry" }
    ],
    instructions: [
      "Add rolled oats and almond milk to a saucepan over medium heat.",
      "Cook for 5-6 minutes, stirring constantly, until thick and creamy.",
      "Remove from heat and stir in the protein powder until fully combined. (Add splash of milk if too thick).",
      "Pour oatmeal into a bowl.",
      "Top with fresh mixed berries and sprinkle with chia seeds."
    ]
  },
  {
    id: "rec-4",
    name: "Mediterranean Chickpea Salad",
    category: "Lunch",
    calories: 460,
    protein: 15,
    carbs: 52,
    fats: 22,
    prepTime: 15,
    difficulty: "Easy",
    tags: ["vegan", "under-500"],
    imageText: "🥗🥒🫑",
    ingredients: [
      { name: "Canned chickpeas", qty: 200, unit: "g", category: "Pantry" },
      { name: "Cucumber", qty: 100, unit: "g", category: "Produce" },
      { name: "Feta cheese", qty: 30, unit: "g", category: "Dairy & Alternatives" },
      { name: "Kalamata olives", qty: 6, unit: "pcs", category: "Pantry" },
      { name: "Olive oil", qty: 1.5, unit: "tbsp", category: "Pantry" }
    ],
    instructions: [
      "Drain and rinse the canned chickpeas.",
      "Dice cucumber, cherry tomatoes, and red onion.",
      "In a large bowl, mix chickpeas, diced vegetables, and kalamata olives.",
      "Crumble feta cheese over the mixture.",
      "Drizzle with olive oil and lemon juice, toss gently, and season with dried oregano, salt, and pepper."
    ]
  },
  {
    id: "rec-5",
    name: "Turkey Sweet Potato Hash",
    category: "Lunch",
    calories: 480,
    protein: 34,
    carbs: 38,
    fats: 16,
    prepTime: 25,
    difficulty: "Medium",
    tags: ["high-protein", "under-500"],
    imageText: "🍠🥩🧅",
    ingredients: [
      { name: "Lean ground turkey", qty: 150, unit: "g", category: "Meat & Seafood" },
      { name: "Sweet potato", qty: 150, unit: "g", category: "Produce" },
      { name: "Bell pepper", qty: 1, unit: "pcs", category: "Produce" },
      { name: "Red onion", qty: 0.5, unit: "pcs", category: "Produce" },
      { name: "Coconut oil", qty: 1, unit: "tbsp", category: "Pantry" }
    ],
    instructions: [
      "Peel sweet potato and dice into small cubes. Microwave for 3 minutes to par-cook.",
      "Heat coconut oil in a large skillet over medium-high heat.",
      "Add diced onions and bell peppers, sauté for 3 minutes.",
      "Add ground turkey, breaking it up with a spatula. Cook until browned (6-8 minutes).",
      "Add sweet potato cubes, garlic powder, paprika, salt, and pepper. Sauté until sweet potato is crispy (5-7 minutes)."
    ]
  },
  {
    id: "rec-6",
    name: "Creamy Garlic Chicken",
    category: "Dinner",
    calories: 590,
    protein: 48,
    carbs: 8,
    fats: 40,
    prepTime: 25,
    difficulty: "Medium",
    tags: ["high-protein", "low-carb", "keto"],
    imageText: "🍗🧄🥛",
    ingredients: [
      { name: "Chicken breast", qty: 200, unit: "g", category: "Meat & Seafood" },
      { name: "Heavy cream", qty: 60, unit: "ml", category: "Dairy & Alternatives" },
      { name: "Parmesan cheese", qty: 20, unit: "g", category: "Dairy & Alternatives" },
      { name: "Spinach", qty: 50, unit: "g", category: "Produce" },
      { name: "Butter", qty: 1, unit: "tbsp", category: "Dairy & Alternatives" }
    ],
    instructions: [
      "Season chicken breast with salt, pepper, and garlic powder.",
      "Melt butter in a skillet over medium-high heat and sear chicken for 6 minutes per side until cooked through. Set aside.",
      "In the same skillet, add minced garlic and sauté for 1 minute.",
      "Pour in heavy cream and bring to a simmer. Stir in parmesan cheese until sauce thickens.",
      "Add spinach and simmer until wilted. Return chicken to the pan and coat with sauce before serving."
    ]
  },
  {
    id: "rec-7",
    name: "Crispy Sesame Tofu Stir Fry",
    category: "Lunch",
    calories: 380,
    protein: 18,
    carbs: 32,
    fats: 20,
    prepTime: 20,
    difficulty: "Easy",
    tags: ["vegan", "under-500"],
    imageText: "🥦🥢🥜",
    ingredients: [
      { name: "Firm tofu", qty: 150, unit: "g", category: "Meat & Seafood" },
      { name: "Broccoli florets", qty: 150, unit: "g", category: "Produce" },
      { name: "Soy sauce", qty: 1.5, unit: "tbsp", category: "Pantry" },
      { name: "Sesame oil", qty: 1, unit: "tbsp", category: "Pantry" },
      { name: "Sesame seeds", qty: 1, unit: "tsp", category: "Pantry" }
    ],
    instructions: [
      "Press tofu with a paper towel to remove moisture, then cut into cubes.",
      "Heat sesame oil in a wok or large skillet over high heat.",
      "Add tofu cubes and fry until crispy on all sides (8-10 minutes).",
      "Add broccoli florets and stir fry for 4 minutes with a splash of water to steam.",
      "Pour in soy sauce, stir well to coat, and garnish with sesame seeds before serving."
    ]
  },
  {
    id: "rec-8",
    name: "Classic Beef & Rice Bowl",
    category: "Lunch",
    calories: 630,
    protein: 44,
    carbs: 65,
    fats: 20,
    prepTime: 18,
    difficulty: "Easy",
    tags: ["high-protein"],
    imageText: "🥩🍚🥦",
    ingredients: [
      { name: "Lean ground beef", qty: 150, unit: "g", category: "Meat & Seafood" },
      { name: "Jasmine rice", qty: 75, unit: "g", category: "Bakery" },
      { name: "Broccoli", qty: 100, unit: "g", category: "Produce" },
      { name: "Teriyaki sauce", qty: 2, unit: "tbsp", category: "Pantry" },
      { name: "Sesame oil", qty: 1, unit: "tsp", category: "Pantry" }
    ],
    instructions: [
      "Rinse and cook jasmine rice according to package directions.",
      "Brown ground beef in a skillet over medium heat, draining excess fat.",
      "Steam broccoli until bright green and tender-crisp.",
      "Pour teriyaki sauce and sesame oil over the ground beef, simmering for 2 minutes.",
      "Assemble bowl with rice on the bottom, ground beef on top, and broccoli on the side."
    ]
  }
];

// Local database for Natural Language parsing inside Analyzer
const INGREDIENTS_DB = {
  "chicken breast": { calories: 165, protein: 31, carbs: 0, fats: 3.6, stdQty: 100, unit: "g", category: "Meat & Seafood" },
  "chicken thigh": { calories: 209, protein: 26, carbs: 0, fats: 11, stdQty: 100, unit: "g", category: "Meat & Seafood" },
  "salmon": { calories: 208, protein: 20, carbs: 0, fats: 13, stdQty: 100, unit: "g", category: "Meat & Seafood" },
  "beef": { calories: 250, protein: 26, carbs: 0, fats: 15, stdQty: 100, unit: "g", category: "Meat & Seafood" },
  "turkey": { calories: 189, protein: 29, carbs: 0, fats: 7, stdQty: 100, unit: "g", category: "Meat & Seafood" },
  "tofu": { calories: 76, protein: 8, carbs: 1.9, fats: 4.8, stdQty: 100, unit: "g", category: "Meat & Seafood" },
  
  "egg": { calories: 72, protein: 6.3, carbs: 0.4, fats: 4.8, stdQty: 1, unit: "piece", category: "Dairy & Alternatives" },
  "eggs": { calories: 72, protein: 6.3, carbs: 0.4, fats: 4.8, stdQty: 1, unit: "piece", category: "Dairy & Alternatives" },
  "egg white": { calories: 17, protein: 3.6, carbs: 0.2, fats: 0.1, stdQty: 1, unit: "piece", category: "Dairy & Alternatives" },
  "milk": { calories: 50, protein: 3.3, carbs: 4.8, fats: 2, stdQty: 100, unit: "ml", category: "Dairy & Alternatives" },
  "almond milk": { calories: 15, protein: 0.5, carbs: 0.3, fats: 1.1, stdQty: 100, unit: "ml", category: "Dairy & Alternatives" },
  "cheddar cheese": { calories: 400, protein: 25, carbs: 1.3, fats: 33, stdQty: 100, unit: "g", category: "Dairy & Alternatives" },
  "feta cheese": { calories: 264, protein: 14, carbs: 4, fats: 21, stdQty: 100, unit: "g", category: "Dairy & Alternatives" },
  "greek yogurt": { calories: 59, protein: 10, carbs: 3.6, fats: 0.4, stdQty: 100, unit: "g", category: "Dairy & Alternatives" },
  "butter": { calories: 102, protein: 0.1, carbs: 0, fats: 11.5, stdQty: 1, unit: "tbsp", category: "Dairy & Alternatives" },
  
  "white rice": { calories: 130, protein: 2.7, carbs: 28, fats: 0.3, stdQty: 100, unit: "g", category: "Bakery" },
  "jasmine rice": { calories: 130, protein: 2.7, carbs: 28, fats: 0.3, stdQty: 100, unit: "g", category: "Bakery" },
  "brown rice": { calories: 112, protein: 2.6, carbs: 23, fats: 0.9, stdQty: 100, unit: "g", category: "Bakery" },
  "quinoa": { calories: 120, protein: 4.4, carbs: 21, fats: 1.9, stdQty: 100, unit: "g", category: "Bakery" },
  "oats": { calories: 389, protein: 16.9, carbs: 66, fats: 6.9, stdQty: 100, unit: "g", category: "Bakery" },
  "rolled oats": { calories: 389, protein: 16.9, carbs: 66, fats: 6.9, stdQty: 100, unit: "g", category: "Bakery" },
  "bread": { calories: 75, protein: 3, carbs: 15, fats: 1, stdQty: 1, unit: "slice", category: "Bakery" },
  "whole wheat bread": { calories: 70, protein: 3.6, carbs: 12, fats: 0.9, stdQty: 1, unit: "slice", category: "Bakery" },
  
  "olive oil": { calories: 119, protein: 0, carbs: 0, fats: 13.5, stdQty: 1, unit: "tbsp", category: "Pantry" },
  "coconut oil": { calories: 120, protein: 0, carbs: 0, fats: 14, stdQty: 1, unit: "tbsp", category: "Pantry" },
  "peanut butter": { calories: 94, protein: 4, carbs: 3.1, fats: 8, stdQty: 1, unit: "tbsp", category: "Pantry" },
  "honey": { calories: 64, protein: 0.1, carbs: 17, fats: 0, stdQty: 1, unit: "tbsp", category: "Pantry" },
  "protein powder": { calories: 120, protein: 25, carbs: 3, fats: 1.5, stdQty: 1, unit: "scoop", category: "Pantry" },
  "soy sauce": { calories: 9, protein: 1.3, carbs: 1, fats: 0.1, stdQty: 1, unit: "tbsp", category: "Pantry" },
  "chia seeds": { calories: 137, protein: 4.7, carbs: 12, fats: 8.6, stdQty: 1, unit: "oz", category: "Pantry" },
  
  "avocado": { calories: 160, protein: 2, carbs: 8.5, fats: 15, stdQty: 1, unit: "medium", category: "Produce" },
  "banana": { calories: 105, protein: 1.3, carbs: 27, fats: 0.3, stdQty: 1, unit: "medium", category: "Produce" },
  "apple": { calories: 95, protein: 0.5, carbs: 25, fats: 0.3, stdQty: 1, unit: "medium", category: "Produce" },
  "berries": { calories: 50, protein: 1, carbs: 12, fats: 0.3, stdQty: 100, unit: "g", category: "Produce" },
  "mixed berries": { calories: 50, protein: 1, carbs: 12, fats: 0.3, stdQty: 100, unit: "g", category: "Produce" },
  "cherry tomatoes": { calories: 18, protein: 0.9, carbs: 3.9, fats: 0.2, stdQty: 100, unit: "g", category: "Produce" },
  "spinach": { calories: 23, protein: 2.9, carbs: 3.6, fats: 0.4, stdQty: 100, unit: "g", category: "Produce" },
  "broccoli": { calories: 34, protein: 2.8, carbs: 7, fats: 0.4, stdQty: 100, unit: "g", category: "Produce" },
  "asparagus": { calories: 20, protein: 2.2, carbs: 3.9, fats: 0.1, stdQty: 100, unit: "g", category: "Produce" },
  "sweet potato": { calories: 86, protein: 1.6, carbs: 20, fats: 0.1, stdQty: 100, unit: "g", category: "Produce" },
  "bell pepper": { calories: 30, protein: 1, carbs: 6, fats: 0.2, stdQty: 1, unit: "piece", category: "Produce" },
  "onion": { calories: 40, protein: 1.1, carbs: 9.3, fats: 0.1, stdQty: 1, unit: "medium", category: "Produce" },
  "garlic clove": { calories: 4, protein: 0.2, carbs: 1, fats: 0, stdQty: 1, unit: "piece", category: "Produce" },
  "garlic cloves": { calories: 4, protein: 0.2, carbs: 1, fats: 0, stdQty: 1, unit: "piece", category: "Produce" },
  "lemon juice": { calories: 3, protein: 0.1, carbs: 1, fats: 0, stdQty: 1, unit: "tbsp", category: "Produce" }
};

// ==========================================
// 2. STATE MANAGEMENT
// ==========================================
let state = {
  userProfile: {
    gender: "male",
    age: 25,
    height: 175,
    weight: 70,
    activity: "lightly-active",
    goal: "maintain",
    macroPreset: "balanced",
    targets: {
      calories: 2200,
      protein: 165,
      carbs: 220,
      fats: 73
    }
  },
  weeklyPlan: {
    monday: { breakfast: [], lunch: [], dinner: [], snacks: [] },
    tuesday: { breakfast: [], lunch: [], dinner: [], snacks: [] },
    wednesday: { breakfast: [], lunch: [], dinner: [], snacks: [] },
    thursday: { breakfast: [], lunch: [], dinner: [], snacks: [] },
    friday: { breakfast: [], lunch: [], dinner: [], snacks: [] },
    saturday: { breakfast: [], lunch: [], dinner: [], snacks: [] },
    sunday: { breakfast: [], lunch: [], dinner: [], snacks: [] }
  },
  customGroceryItems: []
};

// Load initial state from LocalStorage
function loadState() {
  const savedState = localStorage.getItem("nutriplan_app_state");
  if (savedState) {
    try {
      const parsed = JSON.parse(savedState);
      // Fallback merge to ensure structure compatibility
      state = {
        userProfile: { ...state.userProfile, ...parsed.userProfile },
        weeklyPlan: { ...state.weeklyPlan, ...parsed.weeklyPlan },
        customGroceryItems: parsed.customGroceryItems || []
      };
    } catch (e) {
      console.error("Error loading localStorage state, resetting.", e);
    }
  }
}

// Save active state to LocalStorage
function saveState() {
  localStorage.setItem("nutriplan_app_state", JSON.stringify(state));
}

// ==========================================
// 3. CORE LOGIC ENGINES
// ==========================================

// Mifflin-St Jeor Calorie & Macro Target Calculator
function calculateTargets() {
  const p = state.userProfile;
  let bmr = 0;

  // Mifflin-St Jeor Equation
  if (p.gender === "male") {
    bmr = 10 * p.weight + 6.25 * p.height - 5 * p.age + 5;
  } else {
    bmr = 10 * p.weight + 6.25 * p.height - 5 * p.age - 161;
  }

  // Activity Level Multiplier
  const multipliers = {
    "sedentary": 1.2,
    "lightly-active": 1.375,
    "moderately-active": 1.55,
    "very-active": 1.725,
    "extra-active": 1.9
  };
  const tdee = Math.round(bmr * (multipliers[p.activity] || 1.2));

  // Goal adjustments
  let targetCalories = tdee;
  if (p.goal === "lose-fast") targetCalories = Math.round(tdee * 0.80);
  if (p.goal === "lose") targetCalories = Math.round(tdee * 0.90);
  if (p.goal === "gain") targetCalories = Math.round(tdee * 1.10);
  if (p.goal === "gain-fast") targetCalories = Math.round(tdee * 1.20);

  // Macro Splits
  let carbsPct = 40, proteinPct = 30, fatsPct = 30; // Balanced default
  if (p.macroPreset === "high-protein") {
    carbsPct = 35; proteinPct = 40; fatsPct = 25;
  } else if (p.macroPreset === "low-carb") {
    carbsPct = 10; proteinPct = 30; fatsPct = 60;
  }

  // Gram calculations (Protein & Carbs: 4 kcal/g, Fats: 9 kcal/g)
  const proteinGrams = Math.round((targetCalories * (proteinPct / 100)) / 4);
  const carbsGrams = Math.round((targetCalories * (carbsPct / 100)) / 4);
  const fatsGrams = Math.round((targetCalories * (fatsPct / 100)) / 9);

  state.userProfile.targets = {
    calories: targetCalories,
    protein: proteinGrams,
    carbs: carbsGrams,
    fats: fatsGrams,
    bmr: Math.round(bmr),
    tdee: tdee
  };
  saveState();
}

// Natural Language Meal Parser Engine
function parseMealDescription(text) {
  if (!text || text.trim() === "") return null;

  const lines = text.split(/[\n,]+/).map(l => l.trim()).filter(l => l.length > 0);
  const itemsParsed = [];
  
  let totalCal = 0;
  let totalProt = 0;
  let totalCarb = 0;
  let totalFat = 0;

  lines.forEach(line => {
    // Regex matches numbers (including decimals/fractions) and strings
    // e.g., "100g chicken breast", "2 slices of whole wheat bread", "1/2 cup cooked rice", "1.5 avocado"
    const fractionMatch = line.match(/^(\d+)\/(\d+)\s*(.*)$/);
    let quantity = 1;
    let desc = line;

    if (fractionMatch) {
      quantity = parseFloat(fractionMatch[1]) / parseFloat(fractionMatch[2]);
      desc = fractionMatch[3];
    } else {
      const match = line.match(/^([\d\.]+)\s*(grams|g|ml|tbsp|tsp|cups|cup|slices|slice|scoops|scoop|pieces|piece|medium|large|pcs|pc)?\s*(?:of\s+)?(.*)$/i);
      if (match) {
        quantity = parseFloat(match[1]);
        desc = match[3];
      }
    }

    // Clean up descriptive text
    desc = desc.toLowerCase().trim()
      .replace(/^(cooked|raw|grilled|steamed|canned|organic)\s+/, '')
      .replace(/\s+(cooked|raw|grilled|steamed|canned|organic)$/, '');

    // Attempt fuzzy database match
    let dbMatchKey = null;
    let dbMatchData = null;

    // Check exact match
    if (INGREDIENTS_DB[desc]) {
      dbMatchKey = desc;
      dbMatchData = INGREDIENTS_DB[desc];
    } else {
      // Check partial keyword containments (e.g. "chicken" matches "chicken breast", "banana" matches "banana")
      const keys = Object.keys(INGREDIENTS_DB);
      for (let k of keys) {
        if (desc.includes(k) || k.includes(desc)) {
          dbMatchKey = k;
          dbMatchData = INGREDIENTS_DB[k];
          break;
        }
      }
    }

    if (dbMatchData) {
      // Scale nutrition stats based on portion size
      let multiplier = quantity;
      
      // If the DB item is in grams (stdQty = 100g) but the user input indicates grams, adjust multiplier
      const isGramsInput = line.match(/\b(g|grams)\b/i);
      const isMlInput = line.match(/\b(ml)\b/i);

      if (dbMatchData.stdQty === 100 && (isGramsInput || isMlInput || quantity > 5)) {
        // Assume quantity is total grams (e.g. 150g chicken breast)
        multiplier = quantity / 100;
      }

      const itemCal = Math.round(dbMatchData.calories * multiplier);
      const itemProt = parseFloat((dbMatchData.protein * multiplier).toFixed(1));
      const itemCarb = parseFloat((dbMatchData.carbs * multiplier).toFixed(1));
      const itemFat = parseFloat((dbMatchData.fats * multiplier).toFixed(1));

      totalCal += itemCal;
      totalProt += itemProt;
      totalCarb += itemCarb;
      totalFat += itemFat;

      itemsParsed.push({
        rawLine: line,
        matchedName: dbMatchKey,
        qty: quantity,
        unit: dbMatchData.unit,
        calories: itemCal,
        protein: itemProt,
        carbs: itemCarb,
        fats: itemFat,
        category: dbMatchData.category
      });
    } else {
      // Standard default fallback for unmapped ingredients
      const fallbackCal = Math.round(quantity * 80);
      const fallbackProt = Math.round(quantity * 2);
      const fallbackCarb = Math.round(quantity * 10);
      const fallbackFat = Math.round(quantity * 3);

      totalCal += fallbackCal;
      totalProt += fallbackProt;
      totalCarb += fallbackCarb;
      totalFat += fallbackFat;

      itemsParsed.push({
        rawLine: line,
        matchedName: desc + " (Estimated)",
        qty: quantity,
        unit: "portion",
        calories: fallbackCal,
        protein: fallbackProt,
        carbs: fallbackCarb,
        fats: fallbackFat,
        category: "Pantry"
      });
    }
  });

  return {
    items: itemsParsed,
    totals: {
      calories: Math.round(totalCal),
      protein: Math.round(totalProt),
      carbs: Math.round(totalCarb),
      fats: Math.round(totalFat)
    }
  };
}

// Generate unified grocery list from all scheduled planner items
function compileGroceryList() {
  const list = {};

  // Loop through days and slots
  Object.keys(state.weeklyPlan).forEach(day => {
    Object.keys(state.weeklyPlan[day]).forEach(slot => {
      const items = state.weeklyPlan[day][slot];
      items.forEach(item => {
        if (item.ingredients) {
          // It's a recipe matching suggestion structure
          item.ingredients.forEach(ing => {
            const key = ing.name.toLowerCase();
            if (!list[key]) {
              list[key] = {
                name: ing.name,
                qty: 0,
                unit: ing.unit,
                category: ing.category || "Pantry",
                checked: false
              };
            }
            list[key].qty += ing.qty;
          });
        } else {
          // Custom manually added/analyzed meal item
          const key = item.name.toLowerCase();
          if (!list[key]) {
            list[key] = {
              name: item.name,
              qty: 1,
              unit: "servings",
              category: item.category || "Pantry",
              checked: false
            };
          } else {
            list[key].qty += 1;
          }
        }
      });
    });
  });

  // Re-map checked items matching previously checked items in state
  const prevCheckedState = {};
  state.customGroceryItems.forEach(item => {
    if (item.checked) {
      prevCheckedState[item.name.toLowerCase()] = true;
    }
  });

  const compiled = Object.values(list).map(item => {
    if (prevCheckedState[item.name.toLowerCase()]) {
      item.checked = true;
    }
    return item;
  });

  // Inject manual custom grocery items
  state.customGroceryItems.forEach(item => {
    const isAlreadyAggregated = compiled.find(c => c.name.toLowerCase() === item.name.toLowerCase());
    if (!isAlreadyAggregated) {
      compiled.push(item);
    }
  });

  return compiled;
}

// ==========================================
// 4. UI RENDERING & INTERACTIONS
// ==========================================

// Display toast notifications
function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  
  const icon = type === "success" ? "check-circle" : "alert-circle";
  toast.innerHTML = `
    <i data-lucide="${icon}"></i>
    <span class="toast-message">${message}</span>
  `;
  
  container.appendChild(toast);
  lucide.createIcons();
  
  setTimeout(() => toast.classList.add("show"), 10);

  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// Switch SPA tabs
function setupTabs() {
  const navItems = document.querySelectorAll(".nav-item, .mobile-nav-item");
  const tabContents = document.querySelectorAll(".tab-content");

  navItems.forEach(item => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      const tabId = item.getAttribute("data-tab");

      navItems.forEach(n => n.classList.remove("active"));
      tabContents.forEach(tc => tc.classList.remove("active"));

      // Active matching items
      document.querySelectorAll(`[data-tab="${tabId}"]`).forEach(n => n.classList.add("active"));
      const targetSection = document.getElementById(tabId);
      if (targetSection) targetSection.classList.add("active");

      // Hide mobile nav drawer if active
      document.getElementById("mobile-nav").classList.remove("mobile-nav-active-menu");

      // Trigger redraws if navigating to specific tabs
      if (tabId === "dashboard") renderDashboard();
      if (tabId === "planner") renderPlanner();
      if (tabId === "grocery") renderGrocery();
    });
  });

  // Mobile menu toggle
  document.getElementById("mobile-menu-toggle").addEventListener("click", () => {
    document.getElementById("mobile-nav").classList.toggle("mobile-nav-active-menu");
  });
}

// Update Dashboard view
function renderDashboard() {
  // 1. Calculate today's consumed statistics
  const days = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
  const todayIndex = new Date().getDay();
  const todayName = days[todayIndex];

  // Render header calendar date
  const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  document.getElementById("dash-date-string").textContent = new Date().toLocaleDateString('en-US', dateOptions);

  let currentCal = 0, currentP = 0, currentC = 0, currentF = 0;
  const todayMeals = state.weeklyPlan[todayName] || { breakfast: [], lunch: [], dinner: [], snacks: [] };

  Object.keys(todayMeals).forEach(slot => {
    todayMeals[slot].forEach(item => {
      currentCal += item.calories || 0;
      currentP += item.protein || 0;
      currentC += item.carbs || 0;
      currentF += item.fats || 0;
    });
  });

  const targets = state.userProfile.targets;

  // 2. Update text nodes
  document.getElementById("sidebar-user-goal").textContent = `Goal: ${state.userProfile.goal.replace('-', ' ')}`;
  document.getElementById("dash-cal-current").textContent = currentCal.toLocaleString();
  document.getElementById("dash-cal-target").textContent = targets.calories.toLocaleString();

  // 3. Progress Ring Animation (circumference = 2 * pi * r = 2 * 3.14159 * 90 = 565.48)
  const ring = document.getElementById("calorie-progress-ring");
  const pct = Math.min(currentCal / targets.calories, 1.5); // Allow overeating visualization
  const offset = 565.48 - (pct * 565.48);
  ring.style.strokeDashoffset = offset;
  
  if (currentCal > targets.calories) {
    ring.setAttribute("stroke", "var(--danger)");
    document.getElementById("dash-cal-status").innerHTML = `You are <strong>${(currentCal - targets.calories).toLocaleString()} kcal</strong> over your daily limit!`;
  } else {
    ring.setAttribute("stroke", "var(--primary)");
    document.getElementById("dash-cal-status").innerHTML = `<strong>${Math.round(pct * 100)}%</strong> consumed. <strong>${(targets.calories - currentCal).toLocaleString()} kcal</strong> remaining.`;
  }

  // 4. Update macro meters
  const pPct = Math.min(Math.round((currentP / targets.protein) * 100), 200);
  const cPct = Math.min(Math.round((currentC / targets.carbs) * 100), 200);
  const fPct = Math.min(Math.round((currentF / targets.fats) * 100), 200);

  document.getElementById("dash-protein-current").textContent = `${currentP}g`;
  document.getElementById("dash-protein-target").textContent = `${targets.protein}g`;
  document.getElementById("dash-protein-bar").style.width = `${Math.min(pPct, 100)}%`;
  document.getElementById("dash-protein-percent").textContent = `${pPct}%`;

  document.getElementById("dash-carbs-current").textContent = `${currentC}g`;
  document.getElementById("dash-carbs-target").textContent = `${targets.carbs}g`;
  document.getElementById("dash-carbs-bar").style.width = `${Math.min(cPct, 100)}%`;
  document.getElementById("dash-carbs-percent").textContent = `${cPct}%`;

  document.getElementById("dash-fats-current").textContent = `${currentF}g`;
  document.getElementById("dash-fats-target").textContent = `${targets.fats}g`;
  document.getElementById("dash-fats-bar").style.width = `${Math.min(fPct, 100)}%`;
  document.getElementById("dash-fats-percent").textContent = `${fPct}%`;

  // 5. Update Today's planned meals section
  const todayMealsContainer = document.getElementById("todays-meals-list");
  todayMealsContainer.innerHTML = "";

  const slots = ["breakfast", "lunch", "dinner", "snacks"];
  slots.forEach(slot => {
    const container = document.createElement("div");
    container.className = "meal-slot-preview";

    const mealsInSlot = todayMeals[slot] || [];
    if (mealsInSlot.length > 0) {
      // Accumulate nutrition for items in slot
      let slotCal = 0, slotProt = 0, slotCarb = 0, slotFat = 0;
      const names = mealsInSlot.map(m => {
        slotCal += m.calories || 0;
        slotProt += m.protein || 0;
        slotCarb += m.carbs || 0;
        slotFat += m.fats || 0;
        return m.name;
      }).join(", ");

      container.innerHTML = `
        <div class="meal-time">${slot}</div>
        <div class="meal-slot-filled-content">
          <span class="filled-meal-name" title="${names}">${names}</span>
          <span class="filled-meal-cal">${slotCal} kcal</span>
          <span class="filled-meal-macros">P:${slotProt}g · C:${slotCarb}g · F:${slotFat}g</span>
        </div>
      `;
    } else {
      container.innerHTML = `
        <div class="meal-time">${slot}</div>
        <div class="meal-content-placeholder">No meal planned yet</div>
      `;
    }
    todayMealsContainer.appendChild(container);
  });
}

// Render Weekly Planner Grid
function renderPlanner() {
  const container = document.getElementById("weekly-planner-grid");
  container.innerHTML = "";

  const days = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
  const slots = ["breakfast", "lunch", "dinner", "snacks"];

  days.forEach(day => {
    // Calc daily totals
    let dailyCal = 0, dailyProt = 0, dailyCarb = 0, dailyFat = 0;
    Object.keys(state.weeklyPlan[day]).forEach(slot => {
      state.weeklyPlan[day][slot].forEach(item => {
        dailyCal += item.calories || 0;
        dailyProt += item.protein || 0;
        dailyCarb += item.carbs || 0;
        dailyFat += item.fats || 0;
      });
    });

    const dayCard = document.createElement("div");
    dayCard.className = "glass-card day-plan-card";

    // Create day card header
    let headerHTML = `
      <div class="day-header">
        <div class="day-title-info">
          <span class="day-name">${day}</span>
          <span class="day-status-pill">${dailyCal} / ${state.userProfile.targets.calories} kcal</span>
        </div>
        <div class="day-totals-summary">
          <span>Prot: <strong>${dailyProt}g</strong></span>
          <span>Carb: <strong>${dailyCarb}g</strong></span>
          <span>Fat: <strong>${dailyFat}g</strong></span>
        </div>
      </div>
    `;

    // Render Slots grid row
    let rowHTML = `<div class="day-meals-row">`;
    slots.forEach(slot => {
      const foods = state.weeklyPlan[day][slot] || [];
      
      rowHTML += `
        <div class="planner-meal-slot">
          <div class="slot-lbl">${slot}</div>
          <div class="slot-actions">
            <button class="slot-btn slot-btn-add" onclick="triggerQuickAddModal('${day}', '${slot}')" title="Add Item">
              <i data-lucide="plus"></i>
            </button>
          </div>
      `;

      if (foods.length > 0) {
        rowHTML += `<div class="slot-food-list">`;
        foods.forEach((food, idx) => {
          rowHTML += `
            <div class="food-pill">
              <span class="food-pill-name" title="${food.name}">${food.name}</span>
              <div style="display: flex; align-items: center; gap: 0.25rem;">
                <span class="food-pill-cals">${food.calories} kcal</span>
                <span class="slot-btn slot-btn-remove btn-xs" onclick="deletePlannedItem('${day}', '${slot}', ${idx})" style="padding:0; width:16px; height:16px;" title="Remove">×</span>
              </div>
            </div>
          `;
        });
        rowHTML += `</div>`;
      } else {
        rowHTML += `
          <div class="slot-empty" onclick="triggerQuickAddModal('${day}', '${slot}')">
            <span>+ Add Meal</span>
          </div>
        `;
      }
      rowHTML += `</div>`; // End planner-meal-slot
    });
    rowHTML += `</div>`; // End day-meals-row

    dayCard.innerHTML = headerHTML + rowHTML;
    container.appendChild(dayCard);
  });
  
  lucide.createIcons();
}

// Global hooks for dynamic actions
window.deletePlannedItem = function(day, slot, index) {
  state.weeklyPlan[day][slot].splice(index, 1);
  saveState();
  renderPlanner();
  showToast("Meal removed from calendar");
};

// Global variables to track quick add context
let activeQuickAddDay = "monday";
let activeQuickAddSlot = "breakfast";

window.triggerQuickAddModal = function(day, slot) {
  activeQuickAddDay = day;
  activeQuickAddSlot = slot;
  
  // Set default modal selection
  document.getElementById("quick-add-day").value = day;
  document.getElementById("quick-add-slot").value = slot;

  // Instead of full suggestions tab redirect, let's open a visual scroll lists of recipes
  const modal = document.getElementById("quick-add-modal");
  modal.classList.add("open");
};

// Initialize quick add action
document.getElementById("quick-add-modal-close").addEventListener("click", () => {
  document.getElementById("quick-add-modal").classList.remove("open");
});

document.getElementById("quick-add-submit-btn").addEventListener("click", () => {
  const day = document.getElementById("quick-add-day").value;
  const slot = document.getElementById("quick-add-slot").value;

  // Let them jump to Recipes tab to pick a recipe easily or prompt custom add
  document.getElementById("quick-add-modal").classList.remove("open");
  
  // Navigate to Suggestions (healthy recipes)
  document.querySelector(`[data-tab="suggestions"]`).click();
  showToast(`Select a healthy recipe card below to add to ${day} ${slot}!`);
  
  // Save selected quick slot so that "Add to Plan" button defaults to this slot
  window.selectedPlanTarget = { day, slot };
});

// Render healthy recipes/suggestions tab
function renderRecipes(filter = "all", searchQuery = "") {
  const grid = document.getElementById("recipes-cards-grid");
  grid.innerHTML = "";

  const query = searchQuery.toLowerCase().trim();
  const filtered = RECIPES_DB.filter(rec => {
    // 1. Tag filters
    if (filter !== "all") {
      if (filter === "under-500" && rec.calories >= 500) return false;
      if (filter !== "under-500" && !rec.tags.includes(filter)) return false;
    }
    // 2. Search query filters
    if (query !== "") {
      const matchName = rec.name.toLowerCase().includes(query);
      const matchTag = rec.tags.some(t => t.includes(query));
      const matchIngredient = rec.ingredients.some(ing => ing.name.toLowerCase().includes(query));
      if (!matchName && !matchTag && !matchIngredient) return false;
    }
    return true;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="glass-card" style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-muted);">
        <h3>No recipes match your criteria</h3>
        <p>Try clearing search text or choosing a different filter chip.</p>
      </div>
    `;
    return;
  }

  filtered.forEach(rec => {
    const card = document.createElement("div");
    card.className = "glass-card recipe-card";
    
    // Pick first tag
    const displayTag = rec.tags[0].replace('-', ' ');

    card.innerHTML = `
      <div class="recipe-image-wrap">
        <span class="recipe-badge">${displayTag}</span>
        <div class="recipe-image-placeholder">
          <span style="font-size: 3.5rem;">${rec.imageText}</span>
        </div>
      </div>
      <div class="recipe-content">
        <h4 class="recipe-name">${rec.name}</h4>
        <div class="recipe-meta">
          <span><i data-lucide="clock"></i> ${rec.prepTime} mins</span>
          <span><i data-lucide="bar-chart-2"></i> ${rec.difficulty}</span>
        </div>
        <div class="recipe-macros-strip">
          <div class="recipe-macro-item">
            <span class="lbl">Prot</span>
            <span class="val">${rec.protein}g</span>
          </div>
          <div class="recipe-macro-item">
            <span class="lbl">Carbs</span>
            <span class="val">${rec.carbs}g</span>
          </div>
          <div class="recipe-macro-item">
            <span class="lbl">Fat</span>
            <span class="val">${rec.fats}g</span>
          </div>
        </div>
        <div class="recipe-footer">
          <div class="recipe-calories">${rec.calories} <span>kcal</span></div>
          <div style="display:flex; gap: 0.5rem;">
            <button class="btn btn-outline-primary btn-sm" onclick="showRecipeDetail('${rec.id}')">Details</button>
            <button class="btn btn-primary btn-sm" onclick="addRecipeToPlanDirect('${rec.id}')">+</button>
          </div>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
  lucide.createIcons();
}

// Recipe detail modal hook
window.showRecipeDetail = function(recipeId) {
  const rec = RECIPES_DB.find(r => r.id === recipeId);
  if (!rec) return;

  const modalBody = document.getElementById("recipe-modal-body");
  modalBody.innerHTML = `
    <div class="modal-recipe-header">
      <h2 class="modal-recipe-title">${rec.name}</h2>
      <div class="modal-recipe-meta">
        <span><i data-lucide="clock"></i> Prep Time: ${rec.prepTime} minutes</span>
        <span><i data-lucide="bar-chart-2"></i> Skill Level: ${rec.difficulty}</span>
      </div>
    </div>

    <div class="modal-recipe-stats">
      <div class="stat-item">
        <span class="lbl">Calories</span>
        <span class="val" style="color:white;">${rec.calories} kcal</span>
      </div>
      <div class="stat-item">
        <span class="lbl" style="color:var(--color-protein);">Protein</span>
        <span class="val color-protein">${rec.protein}g</span>
      </div>
      <div class="stat-item">
        <span class="lbl" style="color:var(--color-carbs);">Carbs</span>
        <span class="val color-carbs">${rec.carbs}g</span>
      </div>
      <div class="stat-item">
        <span class="lbl" style="color:var(--color-fats);">Fats</span>
        <span class="val color-fats">${rec.fats}g</span>
      </div>
    </div>

    <h3 class="modal-section-title">Ingredients Needed</h3>
    <ul class="modal-ingredients-list">
      ${rec.ingredients.map(ing => `<li><strong>${ing.qty} ${ing.unit}</strong> ${ing.name}</li>`).join("")}
    </ul>

    <h3 class="modal-section-title">Directions / Instructions</h3>
    <div class="modal-instructions-list">
      ${rec.instructions.map(step => `<p>${step}</p>`).join("")}
    </div>

    <button class="btn btn-primary full-width" onclick="addRecipeToPlanDirect('${rec.id}'); document.getElementById('recipe-modal').classList.remove('open');">
      <i data-lucide="calendar"></i> Add to Weekly Plan
    </button>
  `;

  document.getElementById("recipe-modal").classList.add("open");
  lucide.createIcons();
};

document.getElementById("recipe-modal-close").addEventListener("click", () => {
  document.getElementById("recipe-modal").classList.remove("open");
});

// Setup click action on detail backdrop
document.getElementById("recipe-modal").addEventListener("click", (e) => {
  if (e.target === document.getElementById("recipe-modal")) {
    document.getElementById("recipe-modal").classList.remove("open");
  }
});
document.getElementById("quick-add-modal").addEventListener("click", (e) => {
  if (e.target === document.getElementById("quick-add-modal")) {
    document.getElementById("quick-add-modal").classList.remove("open");
  }
});

// Add recipe to plan direct handler
window.addRecipeToPlanDirect = function(recipeId) {
  const rec = RECIPES_DB.find(r => r.id === recipeId);
  if (!rec) return;

  // Check if we have preset target context from quick-add flow, else default to Monday breakfast
  let target = window.selectedPlanTarget || { day: "monday", slot: "breakfast" };

  state.weeklyPlan[target.day][target.slot].push({
    name: rec.name,
    calories: rec.calories,
    protein: rec.protein,
    carbs: rec.carbs,
    fats: rec.fats,
    ingredients: rec.ingredients, // Keep reference for grocery compiler
    category: rec.category
  });

  saveState();
  showToast(`Added "${rec.name}" to ${target.day} ${target.slot}!`);
  
  // Reset selected target state to avoid consecutive adding to same slot without intention
  window.selectedPlanTarget = null;
};

// Setup suggestions filter chips
function setupRecipeFilters() {
  const chips = document.querySelectorAll(".filter-chip");
  const searchInput = document.getElementById("recipe-search-input");

  chips.forEach(chip => {
    chip.addEventListener("click", () => {
      chips.forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      renderRecipes(chip.getAttribute("data-filter"), searchInput.value);
    });
  });

  searchInput.addEventListener("input", () => {
    const activeFilter = document.querySelector(".filter-chip.active").getAttribute("data-filter");
    renderRecipes(activeFilter, searchInput.value);
  });
}

// ==========================================
// 5. MEAL ANALYZER ACTIONS
// ==========================================
function setupMealAnalyzer() {
  const textInput = document.getElementById("analyzer-text-input");
  const btn = document.getElementById("analyzer-btn");
  const sampleBtn = document.getElementById("analyzer-sample-btn");
  const emptyState = document.getElementById("analyzer-empty-state");
  const resultState = document.getElementById("analyzer-result-state");
  
  const totalCalEl = document.getElementById("analysis-total-calories");
  const totalProtEl = document.getElementById("analysis-total-protein");
  const totalCarbEl = document.getElementById("analysis-total-carbs");
  const totalFatEl = document.getElementById("analysis-total-fats");
  const tableBody = document.getElementById("analysis-table-body");

  // Keep a reference to the last analyzed result in memory
  let lastAnalyzedResult = null;

  sampleBtn.addEventListener("click", () => {
    textInput.value = "150g grilled chicken breast\n1 cup brown rice\n100g steamed broccoli\n1 tbsp olive oil";
  });

  btn.addEventListener("click", () => {
    const value = textInput.value;
    const parsed = parseMealDescription(value);

    if (!parsed || parsed.items.length === 0) {
      showToast("Please enter ingredients with weights (e.g. 100g chicken)", "error");
      return;
    }

    lastAnalyzedResult = parsed;

    // Show details
    emptyState.classList.add("hidden");
    resultState.classList.remove("hidden");

    // Populate totals
    totalCalEl.textContent = `${parsed.totals.calories} kcal`;
    totalProtEl.textContent = `${parsed.totals.protein}g`;
    totalCarbEl.textContent = `${parsed.totals.carbs}g`;
    totalFatEl.textContent = `${parsed.totals.fats}g`;

    // Populate rows
    tableBody.innerHTML = "";
    parsed.items.forEach(item => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td><strong>${item.matchedName}</strong></td>
        <td>${item.qty} ${item.unit || "g"}</td>
        <td class="txt-right">${item.calories} kcal</td>
        <td class="txt-right color-protein">${item.protein}g</td>
        <td class="txt-right color-carbs">${item.carbs}g</td>
        <td class="txt-right color-fats">${item.fats}g</td>
      `;
      tableBody.appendChild(row);
    });

    showToast("Meal analyzed successfully!");
  });

  // Calendar quick add
  document.getElementById("analyzer-add-to-plan-btn").addEventListener("click", () => {
    if (!lastAnalyzedResult) {
      showToast("No meal analyzed to add", "error");
      return;
    }

    const day = document.getElementById("analyzer-day-select").value;
    const slot = document.getElementById("analyzer-meal-select").value;

    // Bundle all items as one consolidated meal block
    const mealLabel = textInput.value.split("\n")[0] + (textInput.value.split("\n").length > 1 ? " & more..." : "");

    // Prepare custom ingredients format
    const ingredients = lastAnalyzedResult.items.map(item => ({
      name: item.matchedName.replace(" (Estimated)", ""),
      qty: item.qty,
      unit: item.unit || "g",
      category: item.category || "Pantry"
    }));

    state.weeklyPlan[day][slot].push({
      name: `Analyzed Meal: ${mealLabel}`,
      calories: lastAnalyzedResult.totals.calories,
      protein: lastAnalyzedResult.totals.protein,
      carbs: lastAnalyzedResult.totals.carbs,
      fats: lastAnalyzedResult.totals.fats,
      ingredients: ingredients
    });

    saveState();
    showToast(`Added custom meal to ${day} ${slot}!`);
  });
}

// ==========================================
// 6. PROFILE & CALCULATOR CONTROLS
// ==========================================
function setupCalculator() {
  const form = document.getElementById("calculator-form");
  const ageSlider = document.getElementById("calc-age");
  const heightSlider = document.getElementById("calc-height");
  const weightSlider = document.getElementById("calc-weight");
  
  // Ranges labels sync
  ageSlider.addEventListener("input", () => document.getElementById("age-val").textContent = ageSlider.value);
  heightSlider.addEventListener("input", () => document.getElementById("height-val").textContent = heightSlider.value);
  weightSlider.addEventListener("input", () => document.getElementById("weight-val").textContent = weightSlider.value);

  // Sync sliders to state profile
  function syncSlidersFromState() {
    const u = state.userProfile;
    // Gender radio selection
    document.querySelectorAll(`input[name="gender"]`).forEach(radio => {
      if (radio.value === u.gender) radio.checked = true;
    });
    
    ageSlider.value = u.age;
    document.getElementById("age-val").textContent = u.age;

    heightSlider.value = u.height;
    document.getElementById("height-val").textContent = u.height;

    weightSlider.value = u.weight;
    document.getElementById("weight-val").textContent = u.weight;

    document.getElementById("calc-activity").value = u.activity;
    document.getElementById("calc-goal").value = u.goal;

    // Macro Split Presets
    document.querySelectorAll(".macro-preset-buttons button").forEach(btn => {
      if (btn.getAttribute("data-ratio") === u.macroPreset) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });
  }

  // Live recalculate meters
  function triggerLiveCalculation() {
    // Read genders
    const gender = document.querySelector('input[name="gender"]:checked').value;
    state.userProfile.gender = gender;
    state.userProfile.age = parseInt(ageSlider.value);
    state.userProfile.height = parseInt(heightSlider.value);
    state.userProfile.weight = parseInt(weightSlider.value);
    state.userProfile.activity = document.getElementById("calc-activity").value;
    state.userProfile.goal = document.getElementById("calc-goal").value;

    calculateTargets();
    
    const targets = state.userProfile.targets;

    // Update calculator metrics UI elements
    document.getElementById("calc-bmr-val").textContent = `${targets.bmr.toLocaleString()} kcal`;
    document.getElementById("calc-tdee-val").textContent = `${targets.tdee.toLocaleString()} kcal`;
    document.getElementById("calc-target-calories-val").textContent = targets.calories.toLocaleString();

    // Render Preview Bars and Gram details
    let carbsPct = 40, proteinPct = 30, fatsPct = 30;
    if (state.userProfile.macroPreset === "high-protein") {
      carbsPct = 35; proteinPct = 40; fatsPct = 25;
    } else if (state.userProfile.macroPreset === "low-carb") {
      carbsPct = 10; proteinPct = 30; fatsPct = 60;
    }

    document.getElementById("split-carbs-bar").style.width = `${carbsPct}%`;
    document.getElementById("split-protein-bar").style.width = `${proteinPct}%`;
    document.getElementById("split-fats-bar").style.width = `${fatsPct}%`;

    document.getElementById("split-carbs-gram").textContent = `${targets.carbs}g`;
    document.getElementById("split-protein-gram").textContent = `${targets.protein}g`;
    document.getElementById("split-fats-gram").textContent = `${targets.fats}g`;

    document.querySelector("#split-carbs-bar").nextElementSibling.nextElementSibling.textContent = `${targets.carbs}g`;
    document.querySelector(".macro-split-breakdown-details").innerHTML = `
      <div class="split-detail">
        <span class="dot dot-carbs"></span>
        <span class="lbl">Carbs:</span>
        <strong>${targets.carbs}g</strong>
        <span class="pct">(${carbsPct}%)</span>
      </div>
      <div class="split-detail">
        <span class="dot dot-protein"></span>
        <span class="lbl">Protein:</span>
        <strong>${targets.protein}g</strong>
        <span class="pct">(${proteinPct}%)</span>
      </div>
      <div class="split-detail">
        <span class="dot dot-fats"></span>
        <span class="lbl">Fats:</span>
        <strong>${targets.fats}g</strong>
        <span class="pct">(${fatsPct}%)</span>
      </div>
    `;
  }

  // Add change listeners to all elements
  form.addEventListener("input", triggerLiveCalculation);
  document.getElementById("calc-activity").addEventListener("change", triggerLiveCalculation);
  document.getElementById("calc-goal").addEventListener("change", triggerLiveCalculation);

  // Macro Preset selector
  document.querySelectorAll(".macro-preset-buttons button").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      document.querySelectorAll(".macro-preset-buttons button").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.userProfile.macroPreset = btn.getAttribute("data-ratio");
      triggerLiveCalculation();
    });
  });

  // Apply btn
  document.getElementById("calc-apply-profile-btn").addEventListener("click", () => {
    triggerLiveCalculation();
    saveState();
    
    // Sync profile display in sidebar
    document.getElementById("sidebar-user-goal").textContent = `Goal: ${state.userProfile.goal.replace('-', ' ')}`;
    
    showToast("Profile metrics and nutritional targets saved!");
    // Go to dashboard
    document.querySelector(`[data-tab="dashboard"]`).click();
  });

  syncSlidersFromState();
  triggerLiveCalculation();
}

// ==========================================
// 7. GROCERY LIST MANAGEMENT
// ==========================================
function renderGrocery() {
  const compiledItems = compileGroceryList();
  const container = document.getElementById("grocery-items-grouped");
  container.innerHTML = "";

  if (compiledItems.length === 0) {
    container.innerHTML = `
      <div class="grocery-empty-state">
        <i data-lucide="shopping-cart" class="empty-icon"></i>
        <h3>Your Grocery List is Empty</h3>
        <p>Your calendar planner contains no scheduled meals. Browse suggestions or add some custom entries to generate checklist items automatically.</p>
      </div>
    `;
    lucide.createIcons();
    return;
  }

  // Group by category
  const categories = {};
  compiledItems.forEach(item => {
    const cat = item.category || "Pantry";
    if (!categories[cat]) categories[cat] = [];
    categories[cat].push(item);
  });

  Object.keys(categories).forEach(cat => {
    const block = document.createElement("div");
    block.className = "grocery-category-block";

    const title = document.createElement("h4");
    title.className = "grocery-category-title";
    title.textContent = cat;

    const listRow = document.createElement("div");
    listRow.className = "grocery-items-list";

    categories[cat].forEach(item => {
      const lbl = document.createElement("label");
      lbl.className = "grocery-item-checkbox";
      
      const checkInput = document.createElement("input");
      checkInput.type = "checkbox";
      checkInput.checked = item.checked || false;
      checkInput.addEventListener("change", () => {
        item.checked = checkInput.checked;
        toggleGroceryItemCheck(item.name, checkInput.checked);
      });

      lbl.appendChild(checkInput);

      const nameSpan = document.createElement("span");
      nameSpan.className = "grocery-item-name";
      nameSpan.textContent = item.name;
      lbl.appendChild(nameSpan);

      if (item.qty) {
        const qtySpan = document.createElement("span");
        qtySpan.className = "grocery-item-qty";
        qtySpan.textContent = `${parseFloat(item.qty.toFixed(1))} ${item.unit || ""}`;
        lbl.appendChild(qtySpan);
      }

      listRow.appendChild(lbl);
    });

    block.appendChild(title);
    block.appendChild(listRow);
    container.appendChild(block);
  });
}

function toggleGroceryItemCheck(name, isChecked) {
  // Update custom list items
  const manualItem = state.customGroceryItems.find(c => c.name.toLowerCase() === name.toLowerCase());
  if (manualItem) {
    manualItem.checked = isChecked;
  } else {
    // If it's a dynamic ingredient, store its checked state inside the custom items list to persist across rebuilds
    state.customGroceryItems.push({
      name: name,
      qty: 0, // 0 quantities represent dynamic checked persistence hooks
      unit: "",
      category: "",
      checked: isChecked
    });
  }
  saveState();
}

function setupGroceryControls() {
  const customInput = document.getElementById("grocery-custom-input");
  const customCat = document.getElementById("grocery-custom-category");
  const addBtn = document.getElementById("grocery-custom-add-btn");

  addBtn.addEventListener("click", () => {
    const val = customInput.value.trim();
    if (val === "") return;

    // Check duplicate
    const exists = state.customGroceryItems.find(c => c.name.toLowerCase() === val.toLowerCase());
    if (exists) {
      showToast("Item already in grocery list", "error");
      return;
    }

    state.customGroceryItems.push({
      name: val,
      qty: 0,
      unit: "",
      category: customCat.value,
      checked: false
    });

    customInput.value = "";
    saveState();
    renderGrocery();
    showToast(`Added "${val}" to shopping list`);
  });

  // Clear checked
  document.getElementById("grocery-clear-checked").addEventListener("click", () => {
    // Filters out manual ones that are checked
    state.customGroceryItems = state.customGroceryItems.filter(item => !item.checked);
    
    // We should also clear checking hooks on dynamic recipe ingredients.
    // By re-saving the filtered list, compileGroceryList will no longer find checked persistence.
    saveState();
    renderGrocery();
    showToast("Cleared checked items");
  });

  // Reset list
  document.getElementById("grocery-clear-all").addEventListener("click", () => {
    state.customGroceryItems = [];
    // Reset planner weekly items to completely empty
    Object.keys(state.weeklyPlan).forEach(day => {
      Object.keys(state.weeklyPlan[day]).forEach(slot => {
        state.weeklyPlan[day][slot] = [];
      });
    });
    saveState();
    renderGrocery();
    showToast("Grocery checklist and weekly plans reset");
  });

  // Print list (standard printing style helper)
  document.getElementById("grocery-print-btn").addEventListener("click", () => {
    window.print();
  });
}

// ==========================================
// 8. ADDITIONAL PLANNER ACTIONS & INITIALIZATION
// ==========================================
function setupPlannerControls() {
  // Clear weekly plan button
  document.getElementById("planner-clear-btn").addEventListener("click", () => {
    Object.keys(state.weeklyPlan).forEach(day => {
      Object.keys(state.weeklyPlan[day]).forEach(slot => {
        state.weeklyPlan[day][slot] = [];
      });
    });
    saveState();
    renderPlanner();
    showToast("Weekly planner cleared");
  });

  // Copy previous day button
  document.getElementById("planner-copy-prev-btn").addEventListener("click", () => {
    const days = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
    const todayIndex = new Date().getDay(); // 0 is Sunday, 1 is Monday
    
    // Convert to 0-indexed monday-sunday
    const todayName = days[(todayIndex === 0 ? 6 : todayIndex - 1)];
    const prevDayName = days[(todayIndex === 0 ? 5 : (todayIndex - 2 < 0 ? 6 : todayIndex - 2))];

    const sourceMeals = state.weeklyPlan[prevDayName];
    if (sourceMeals) {
      // deep clone source meals
      state.weeklyPlan[todayName] = JSON.parse(JSON.stringify(sourceMeals));
      saveState();
      renderPlanner();
      showToast(`Copied meals from ${prevDayName} to ${todayName}!`);
    }
  });

  // Quick action buttons in Dashboard
  document.getElementById("dash-quick-calc-btn").addEventListener("click", () => {
    document.querySelector(`[data-tab="calculator"]`).click();
  });

  document.getElementById("dash-quick-planner-btn").addEventListener("click", () => {
    document.querySelector(`[data-tab="planner"]`).click();
  });

  document.getElementById("dash-edit-today-btn").addEventListener("click", () => {
    document.querySelector(`[data-tab="planner"]`).click();
  });
}

// Global initialization
document.addEventListener("DOMContentLoaded", () => {
  loadState();
  setupTabs();
  
  // Initial runs
  calculateTargets();
  renderDashboard();
  renderRecipes("all", "");
  
  // Setup feature controls
  setupRecipeFilters();
  setupMealAnalyzer();
  setupCalculator();
  renderGrocery();
  setupGroceryControls();
  setupPlannerControls();
  
  // Run Lucide initialization
  lucide.createIcons();
});
