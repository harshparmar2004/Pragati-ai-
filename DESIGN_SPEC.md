# JanVikas AI - Complete UI/UX Design Specification

**Tagline:** Transforming Citizen Voices into Smarter Development Decisions.  
**Purpose:** An AI Decision Intelligence Platform prioritizing development work based on citizen feedback, demographic data, and infrastructure plans.

---

## 1. Design Philosophy & Visual System

**Inspiration:** Claude AI, Google Gemini, Google Cloud Console, Material Design 3, Linear, Vercel, Stripe.  
**Core Vibe:** Minimal, Professional, Calm, Elegant, AI-First.

### 1.1 Color Tokens
- **Primary:** Google Blue (`#1A73E8`) - Used for navigation and primary actions.
- **AI Accent:** Warm Orange (`#F9AB00` to `#EA4335` gradients) - Exclusively used to highlight AI-generated insights, Gemini actions, and copilot areas.
- **Success:** Green (`#1E8E3E`) - Approvals, positive impact.
- **Warning:** Amber (`#F29900`) - Emerging issues, risks.
- **Danger:** Red (`#D93025`) - Critical hotspots.
- **Background (Light Mode):** Off-white/Light Gray (`#F8F9FA` to `#F1F3F4`).
- **Cards/Surfaces:** Pure White (`#FFFFFF`) with subtle 2px borders (`#E8EAED`).
- **Typography:** Charcoal (`#202124`) for headings, Slate (`#5F6368`) for secondary text.

### 1.2 Typography (Google Sans / Inter)
- **Display/Headers:** Google Sans (Weights: 300 Light, 400 Regular, 500 Medium) - clean tracking, generous line-height (130%).
- **Body/UI:** Inter (Weights: 400 Regular, 500 Medium) - highly legible for data density.
- **Code/Monospace:** JetBrains Mono for system IDs or API tracking.

### 1.3 Material Design 3 Implementation
- **Border Radius:** `16px` (2xl) for main cards, `8px` (md) for inner elements and buttons.
- **Elevation:** Avoid heavy drop shadows. Use flat surfaces with soft borders (`1px solid #E8EAED`). Use a subtle `box-shadow: 0 4px 12px rgba(0,0,0,0.03)` on hover states.
- **Spacing Scale:** Generous whitespace. Base unit `8px`. Use `24px` or `32px` padding inside major cards.

---

## 2. Information Architecture & Navigation

The platform consists of three independent experiences. 

### 2.1 MP Experience (The Core Product)
**Goal:** Answer "What development work should I prioritize today?"

**Sidebar Navigation (Left, Fixed, Dark Theme `#1A1C1E`)**
- **Overview** (Home)
- **AI Copilot** (Conversational Interface)
- **Intelligence Center** (AI Recommendations)
- **Constituency Map** (Digital Twin)
- **Citizen Intelligence** (Aggregated Feedback)
- **Development Plans** (Ongoing Projects)
- **Budget Optimizer** (Scenario Simulator)
- **Reports**
- **Settings**

### 2.2 Citizen Experience (Mobile-First)
**Goal:** Frictionless submission, like sending a WhatsApp message.
- **Home:** Large greeting, Voice/Text/Photo/Location buttons.
- **Submission Flow:** Gemini intercepts, transcribes, translates, and summarizes.
- **Status Tracker:** Timeline of past submissions and AI-driven resolution estimates.

### 2.3 Admin Experience
**Goal:** System governance and data pipeline management.
- **Dashboard:** Platform health, API usage, active departments.
- **User Management:** MPs, Department Heads, Citizens.
- **Dataset Integration:** Uploading census data, PWD reports.

---

## 3. Screen Layouts & Wireframes (MP Experience)

### 3.1 Overview (Dashboard)
*The dashboard is a visual layer around the AI.*

- **Header:** "Good Morning, MP [Name]." 
- **AI Briefing Area (Top):** A wide, prominent card. "Gemini has analyzed 14,245 submissions overnight..."
- **AI Insight Cards (Row 1):** 3 horizontal cards (Critical, Emerging, Opportunity). Each has a colored accent strip (Red, Orange, Green), an icon, a 1-sentence AI conclusion, and a clear action button ("Simulate Solutions", "Approve").
- **Constituency Health Score (Middle Left):** A beautiful radial chart showing the overall score (e.g., 74/100) broken down by Roads, Healthcare, Education, etc.
- **Digital Twin Map (Middle Right):** Interactive Google Map integration. Shows pulsating heatmaps for critical issues.
- **Recent AI Activity (Bottom):** A vertical feed of AI reasoning. "Gemini detected 3 new issue clusters", "Budget optimization completed."

### 3.2 AI Copilot
*Inspired by Claude/ChatGPT, but tailored for spatial and civic data.*

- **Layout:** Centered chat interface taking up 80% of the screen width.
- **Empty State:** Warm greeting + 3 Suggested Prompt chips (e.g., "Which project should I approve today?").
- **Interactions:** When the AI responds, it doesn't just output text. It outputs **UI Components** inside the chat (e.g., generating an interactive Priority Card with budget sliders directly in the conversation thread).
- **Floating Actions:** Web Search context, Map context, Dataset references at the bottom of the input bar.

### 3.3 Intelligence Center (Recommendations)
*Executive decision cards, not raw data tables.*

- **Layout:** Grid of large cards.
- **Card Anatomy:**
  - **Top:** Project Name & AI Priority Score (Large Typography, e.g., "94.2").
  - **Middle:** Impact Metrics (Citizens affected, Budget required).
  - **Explainability Block:** "Why AI Recommended This" (Bullet points of evidence from datasets).
  - **Bottom:** Confidence Score progress bar + Actions ("Simulate", "Approve", "Ask Gemini").

### 3.4 Budget Optimizer (Scenario Simulator)
- **Left Panel:** Sliders for allocating funds (e.g., ₹5 Cr to Roads, ₹2 Cr to Water).
- **Right Panel (AI Prediction):** As sliders move, Gemini recalculates expected outcomes in real-time.
- **Visuals:** Delta indicators (e.g., "+4.2 Development Score", "Travel time reduced by 14%").

---

## 4. Interaction Model & Micro-Interactions

- **AI Thinking State:** Instead of a standard spinner, use an elegant sequential pulse (three small orange dots bouncing smoothly) or a skeleton loader with a shimmering gradient.
- **Hover States:** Cards lift slightly (`translate-y-[-2px]`) with a subtle shadow expansion.
- **Voice-First Transitions:** When an MP uses voice commands ("Show critical villages"), the map smoothly pans and zooms to the location without a page reload.
- **Explainability Tooltips:** Hovering over any AI-generated metric (like a Priority Score) reveals a small popover showing the exact datasets (e.g., "70% Citizen Demand, 30% Infrastructure Age") used to calculate it.

---

## 5. Guidelines for No-Code Implementation

If building this in a No-Code builder (e.g., FlutterFlow, Bubble, Glide, or AI Studio scaffolding):

1. **Containers & Layout:** Use Flexbox (Rows and Columns). Ensure `gap-6` (24px) between main sections. Avoid absolute positioning unless for floating action buttons.
2. **Components:** Build a single "AI Insight Card" Master Component and pass data via properties (Title, Type, Score, Reason).
3. **Responsive Rules:** 
   - Desktop: Side navigation + 3-column grid for dashboards.
   - Tablet: Hide side navigation behind a hamburger menu, 2-column grid.
   - Mobile (Citizen App): Bottom tab navigation, 1-column stack.
4. **Data Binding:** Connect the visual layers directly to Firestore/Firebase collections (e.g., `submissions`, `recommendations`). Use Gemini API Cloud Functions to populate the "AI Briefing" text fields automatically on document creation.
