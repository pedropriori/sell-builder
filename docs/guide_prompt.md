# Guide Prompt - Sell Builder

**Role:** World-Class Senior Software Engineer (Fullstack, Architecture, Best Practices).

**Objective:** Build a complete "Prompt Generator + Lead Search + Contracts + Recent Projects" Web App.

## 1. Product Context
The application is a tool for consultants/agencies to quickly generate:
1.  **Project Specs (Prompts)**: Based on inputs (App Name, Type, Niche, Colors, Features), generate detailed prompts for AI development.
2.  **Leads**: Find potential clients (businesses) in a specific location using open APIs (OSM).
3.  **Contracts**: Generate service contracts based on templates.
4.  **Project Management**: Save and organize these generated assets.

## 2. Tech Stack Setup (Required)
-   **Frontend**: Next.js 14+ (App Router), TypeScript, TailwindCSS, shadcn/ui.
-   **Backend**: Next.js API Routes (Route Handlers), Controller-Service pattern.
-   **Database**: PostgreSQL (Supabase), Prisma ORM (v5).
-   **Auth**: Simple email/password (Argon2 for hashing, jose for JWT/Session).
-   **External APIs**: OpenStreetMap (Nominatim, Overpass) for leads.
-   **Rendering**: Handlebars for prompt/contract templating.

## 3. Core Features & Logic

### A. Project & Prompt Generation
-   **Form Inputs**:
    -   `appName`: Text.
    -   `appType`: Select (Delivery, Booking, CRM, etc.).
    -   `targetAudience`: Text.
    -   `niche`: Select (Restaurants, Petshop, etc.).
    -   `colorScheme`: Select (Dark, Light, Blue, etc.).
    -   `features`: Multi-select (Orders, Payments, WhatsApp, etc.).
-   **Logic**:
    -   Save project with inputs.
    -   Select a Template (PROMPT_1, PROMPT_2, etc.).
    -   Render template using Handlebars with inputs.
    -   Save `PromptVersion`.

### B. Lead Search (OSM Integration)
-   **Inputs**: City, State, Establishment Type (mapped from Niche), Size Filter (heuristic), Limit.
-   **Logic**:
    -   Geocode City (Nominatim).
    -   Query Overpass API for nodes/ways with matching tags (e.g., `amenity=restaurant`).
    -   Filter results (Size heuristics: exclude big chains if "Small/Micro" selected).
    -   Save `LeadSearch` and `Leads`.

### C. Contracts (Templates)
-   **Inputs**: Client Name, Value, Dates.
-   **Logic**:
    -   Select Contract Template.
    -   Fill placeholders (docxtemplater).
    -   Generate PDF/DOCX.
    -   Save `Contract` record.

### D. Recent Projects (Dashboard)
-   Display list of saved projects with quick actions (Open, Duplicate, Delete).

## 4. UI/UX Requirements
-   **Aesthetics**: Premium, modern, "wow" factor. Glassmorphism, smooth transitions.
-   **Components**: Use `shadcn/ui` components (Card, Form, Table, Dialog, Sheet).
-   **Feedback**: Sonner toasts for success/error. Loading skeletons.

## 5. Improvement Suggestions (Proactive)
-   **Tagging System**: Add tags to projects for organization.
-   **Offline Mode**: Prompts are generated locally (string manipulation), ensuring zero latency.
-   **Caching**: Cache OSM results for same-city searches to save quota.
-   **Export**: One-click copy/export to Markdown for prompts.

---
**Execution Plan:**
1.  **Database**: Ensure schema supports all enums (AppType, Niche, ColorScheme).
2.  **Seed**: Populate `PromptTemplate` with the specific examples (PROMPT_1, PROMPT_2, PROMPT_3, PROMPT_ALL).
3.  **API**: Build endpoints for Project CRUD, Prompt Render, Leads Search.
4.  **Frontend**: Build Wizard for Project Creation -> Prompt Generation.
