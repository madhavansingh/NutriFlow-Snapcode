# NutriFlow — Personal Nutrition, Gamified Progress & Smart Supplement Marketplace

> A premium, high-fidelity wellness ecosystem built to close the gap between calorie counting and daily health success.

---

## 1. Problem Statement
The fitness landscape is flooded with calorie counters and macro trackers, yet users consistently fail to hit their wellness goals. Why?
* **Actionable Gap**: Seeing "1,800 kcal" or "140g Protein" does not translate into knowing what meal to prepare for breakfast.
* **Analysis Paralysis**: Raw spreadsheet grids of carbs and fat logs overwhelm users, hiding active nutritional deficiencies.
* **Fragmented Journeys**: Planning meals, viewing consistency statistics, searching recipes, and matching supplement stacks exist in separate, disconnected platforms.

Without cohesion, nutrition feels like homework.

---

## 2. Our Solution
**NutriFlow** consolidates the entire nutrition cycle into a single, unified premium night-mode web platform. By combining a personalized assessments funnel, an interactive AI Diet Planner, a real-time tracking Dashboard, a Netflix-style Healthy Meal Discovery database, a Smart Nutrition Marketplace, and a Flagship AI Nutrition Intelligence center, NutriFlow provides a seamless, end-to-end wellness cockpit.

---

## 3. Platform Walkthrough

### 3.1 Premium Onboarding Wizard
Before entering the platform, new users are guided through a sleek 3-step Assessment Wizard (`onboarding.html`). Rather than overwhelming them with form fields, it leverages card selections that scale and glow. The wizard collects:
* **The Goal**: Weight Loss, Muscle Gain, Healthy Living, or Athletic Performance.
* **The Lifestyle**: Student, Working Professional, Desk Job, or Active Athlete.
* **Core Focus Area**: Calorie Counting, Macro Ratios, Clean Sourcing, or Supplementation.
* *Processing Visual*: A custom calibration sequence dynamically calculates BMR and target macros with GSAP numerical count-up tickers.

### 3.2 Main Landing Page
The home landing page (`index.html`) serves as the marketing and entry portal. It introduces the brand's wellness mission, highlights featured healthy meal macros, and provides returning-user recognition:
* **Memory Hook**: Once a user completes onboarding, returning to the landing page changes all primary CTAs from "Build My Plan" to "Continue to Dashboard" and displays a custom hero greeting (e.g. *"Welcome back, Madhavan! Your plan is active.*").
* **Symmetrical Design**: Uses circular crop layouts for food plates and typography choices that reflect high-end casual dining upgraded to clean eating.

### 3.3 AI Diet Planner
The AI Planner (`planner.html`) generates custom 4-meal schedules based on user specifications:
* **Dynamic Swap Mechanics**: Clicking "Swap Option" on any breakfast, lunch, or dinner card dynamically re-evaluates the macro models, switching to a different high-resolution recipe in real-time.
* **Transfer to Dashboard**: Once satisfied, the user can click "Transfer & Open" to push their calculated calories, protein, carbs, and water limits directly into the tracking dashboard.

### 3.4 Interactive Nutrition Dashboard
The Dashboard (`dashboard.html`) is the core day-to-day log tracking cockpit:
* **Dynamic Assessments Hook**: Automatically reads URL parameters or `localStorage` variables to adapt the daily calorie target, water volume, and macro goals (e.g., scale targets up to 3,500 kcal for athletic loading, or down to 1,800 kcal for deficit cuts).
* **Live Calorie Ring**: An SVG-based circular progress ring draws its path dynamically based on calories consumed.
* **AI Coach Region**: Offers goal-specific suggestions (e.g. alert checks on fat limits for weight loss or protein timings for muscle gain).

### 3.5 Healthy Meal Discovery Platform
A "Netflix-style" card exploration hub (`meal-discovery.html`):
* **Real-Time Multi-Filtering**: Instant, zero-latency filters sort through vegetarian, vegan, high-protein, low-carb, and keto recipes.
* **Saved Drawer Overlay**: Toggling favorite hearts scales the badges and lists items inside a glassmorphic sliding sidebar drawer. Users can clear items or batch-export their saved menu lists.
* **Detailed Recipe Modal**: Displays cooking preparation times, micronutrient health benefits, and custom AI coach tips.

### 3.6 Smart Nutrition Marketplace
A curated e-commerce interface (`marketplace.html`) designed to recommend supplements that match the user's active goal:
* **Side-by-Side Product Comparison Matrix**: Allows selecting any two products (e.g., Whey Isolate vs. Creatine) to render a side-by-side comparative table detailing pricing, AI quality scores, detailed nutritional facts, and ingredient splits.
* **AI Stack Generator**: Evaluates current goals to bundle products instantly (e.g. *Muscle Gain Stack*).
* **Wishlist Counter**: Synchronizes wishlisted items to the user's universal progress profile.

### 3.7 Wellness Profile & Gamification Hub
A progress-tracking profile page (`profile.html`):
* **wellness Score Piece**: A glowing, animated gauge tracking overall wellness ratings out of 100.
* **Contribution Heatmap Grid**: A GitHub-style contribution matrix visualizing 105 days of logged wellness habits. Hovering over cells displays tooltips indicating exact daily scores.
* **Timeline Progression**: Traces chronological wellness stages, allowing users to remove meals or review achievements.

### 3.8 Flagship AI Nutrition Intelligence Center
A visual diagnostics center (`nutrition-intelligence.html`) that acts as the flag experience for final hackathon evaluation:
* **centerpiece SVG Ring**: Displays a large animated circular ring measuring the Overall Nutrition Score (`91/100`), backed by sub-ratings like Protein Quality, Meal Consistency, and Food Diversity.
* **timeline progression nodes**: Interactive Weeks 1 to 4 selector nodes. Toggling weeks redraws the SVG score ring and updates metrics in real-time.
* **Deficiency Gaps**: Warnings alerting users to low fiber or water intake, supported by clear food suggestions.

---

## 4. Technology Used & Frontend Architecture
* **Core Engine**: Semantic HTML5, Vanilla CSS3 (Custom Design Token variables), and ES6+ JavaScript.
* **Motion & Animation**: [GSAP (GreenSock Animation Platform)](https://greensock.com/gsap/) for high-performance scale transitions, stagger cascades, timeline fades, and smooth numerical count-ups.
* **Iconography**: [Ionicons](https://ionicons.com/) vector CDN.
* **Typography**: `'Forum', cursive` for classical display headers; `'DM Sans', sans-serif` for high-readability body copy.
* **Memory Layer**: Full persistence using client-side `localStorage` to synchronize favorites, onboarding states, user names, and goals across all seven pages.

---

## 5. UI/UX Decisions & Contrast Pass
To ensure a high-end health-tech presentation, we executed a complete visual polish pass:
* **Double-Shielding Hero Overlay**: The landing page slider utilizes relative positioning masked under a dark linear gradient (`rgba(14, 15, 17, 0.75)` to `rgba(14, 15, 17, 0.98)`). This ensures 100% white text legibility, regardless of background image brightness.
* **Typography Contrast**: Boosted the global grey description color (`--silver` and `--quick-silver`) from `65%` to **`78%` lightness** (`hsla(0, 0%, 78%, 1)`) to guarantee Apple/Stripe-level accessibility compliance.
* **Card Depth & Hover Glows**: Integrated emerald/lime green outlines (`rgba(16, 185, 129, 0.35)`) and translates (`translateY(-4px)`) on card hovers, giving a glowing response to cursor interactions.

---

## 6. How We Match The Judging Criteria

### 6.1 Design & User Experience
The deep night-mode color palette combined with elegant Forum typography feels premium and premium-tech. Fluid transitions, skeleton loader shimmers, and micro-interactions make the platform feel like a finished, live application.

### 6.2 Feature Relevance
Directly answers user fatigue with calorie trackers. Instead of just showing numbers, NutriFlow warns users about fiber gaps, suggests swapping breakfasts, and provides side-by-side product comparisons to make diet management actionable.

### 6.3 Functionality & Responsiveness
The entire system operates on 100% client-side logic. The assessments, filters, drawers, timeline switchers, and command palettes work instantly without API errors. The layout is optimized to maintain proportions on desktop, tablet, and mobile screens.

### 6.4 Creativity & Innovation
Integrating a GitHub-style habit log calendar, keyboard shortcuts command palette (`Ctrl + K`), dynamic user-memory adaptation, and side-by-side product comparison cards showcases creative frontend engineering rarely seen in restaurant rebrand submissions.

---

## 7. Local Setup Instructions

1. Clone or download the repository to your local drive.
2. Open [index.html](./index.html) directly in any modern web browser.
3. For the best experience (including keyboard shortcuts and transition overlays), serve the folder using a local web server:
   * **Node.js**: `npx http-server -p 8000`
   * **Python**: `python -m http.server 8000`
4. Navigate to `http://localhost:8000` in your browser.

*Shortcut Command Palette Guide*: Press `Ctrl + K` (or `Cmd + K` on Mac) at any time to open the universal command bar. Type search queries or select navigation shortcuts using arrow keys and Enter.
