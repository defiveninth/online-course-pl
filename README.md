# 🔬 SenseLab — Feel the Biology / Биологияны сезін

[![Framework - Next.js](https://img.shields.io/badge/Framework-Next.js%2016-black?style=flat-sky&logo=next.js)](https://nextjs.org/)
[![Library - React 19](https://img.shields.io/badge/Library-React%2019-blue?style=flat-sky&logo=react)](https://react.dev/)
[![Graphics - Three.js](https://img.shields.io/badge/Graphics-Three.js-orange?style=flat-sky&logo=three.js)](https://threejs.org/)
[![AI - Gemini](https://img.shields.io/badge/AI-Google%20Gemini-pink?style=flat-sky&logo=google-gemini)](https://ai.google.dev/)
[![Accessibility - WCAG 2.1](https://img.shields.io/badge/Accessibility-WCAG%202.1%20Compliant-brightgreen?style=flat-sky)](https://www.w3.org/WAI/standards-guidelines/wcag/)
[![Languages - Tri--lingual](https://img.shields.io/badge/Languages-KK%20%7C%20RU%20%7C%20EN-purple?style=flat-sky)](#multilingual-support)

**SenseLab** is a premium, tri-lingual, and fully inclusive **Virtual Scientific Laboratory** designed to democratize and elevate biology education for school students, specifically tailored to support individuals with **Special Educational Needs (SEN)**. By combining **pedagogy, neuroscience, and advanced web technologies**, SenseLab implements a **multisensory learning approach**—enabling students to study biology through sight, hearing, and touch.

---

## 🌟 Key Pillars & Multisensory Approach

Modern neuroscience proves that multisensory learning activates multiple regions of the brain simultaneously, boosting long-term knowledge retention by up to **75%**. SenseLab brings this principle to life:

```mermaid
graph TD
    A[SenseLab Platform] --> B[👁️ Sight: Visual Learning]
    A --> C[👂 Hearing: Auditory Learning]
    A --> D[🖐️ Touch: Kinesthetic Learning]
    
    B --> B1[Interactive 3D WebGL Models]
    B --> B2[Accessibility Color Filters & Sizing]
    
    C --> C1[Localized Audio Nnarrations]
    C --> C2[Interactive Sound Cues]
    
    D --> D1[Interactive Drag & Drop Games]
    D --> D2[Gamified Self-Assessment Quizzes]
    
    A --> E[🤖 SenseLab AI Tutor]
    E --> E1[Context-Aware Gemini API integration]
    E --> E2[Safe, Localized Neuropedagogical Guidance]
```

### 👁️ Sight (Visual Learning)
* **3D Biological Visualizations**: High-fidelity, rotatable, and interactive 3D WebGL models (Cell, Heart, Photosynthesis, DNA) built with Three.js.
* **Inclusive Visual Adaptations**: A floating accessibility engine allowing users to dynamically modify their layout:
  * **Dynamic Font Sizes**: Adjust text size on-the-fly (`-2` to `+4` steps) to support low-vision readers.
  * **Contrast Variations**: Normal, High Contrast, and Inverted colors to enhance readability.
  * **Colorblind Simulators & Filters**: Standardized SVG-based color adjustments for **Grayscale**, **Protanopia** (Red-blind), **Deuteranopia** (Green-blind), and **Tritanopia** (Blue-blind) students.

### 👂 Hearing (Auditory Learning)
* **Localized Audio Explanations**: Rich, multi-lingual audio controllers allowing students to listen to descriptive guides for every single biological step and organelle.
* **Adjustable Playback**: Integrated audio player controls allowing custom play, pause, progression tracking, and volume levels.

### 🖐️ Touch & Interaction (Kinesthetic Learning)
* **Drag & Drop Terminology Matching**: Engaging tactile activities where students drag biological terms to their appropriate descriptions, reinforcing motor-sensory memory.
* **Gamified Quizzes**: Instant-feedback diagnostic tests at the end of each module to test and reward understanding.

---

## 🤖 SenseLab AI Tutor

SenseLab is integrated with a custom **AI Tutor** powered by the **Google Gemini API**. 

### Context-Aware Prompting Engine
When a student talks to the AI Tutor, the backend automatically generates a comprehensive system instructions payload containing:
1. **The Active Module**: Core parameters, descriptions, and facts.
2. **The Exact Step**: What part of the 3D model the student is currently inspecting.
3. **The Language State**: The conversation is kept strictly aligned with the student's chosen language (Kazakh, Russian, or English).

```typescript
// System instruction builder in lib/ai-context.ts
export function buildTopicSystemPrompt(topic: LabTopic, locale: Locale, currentStep: number): string {
  // Safe prompt ensuring standard-aligned, age-appropriate biology education.
}
```

### Intelligent Model Fallbacks
To guarantee uptime and high performance, the chat API endpoint implements a robust, sequential fallback across multiple Gemini models:
1. `GEMINI_MODEL` (Custom environment variable override)
2. `gemini-2.5-flash` (Ultimate speed and reasoning)
3. `gemini-2.0-flash-lite` (Lightweight and highly responsive)
4. `gemini-1.5-flash` (Proven context window fallback)

---

## 🧪 Interactive Lab Modules

SenseLab features **four** fully developed interactive scientific modules, each packed with 3D components, multi-lingual narratives, tests, drag-and-drop activities, and AI guidelines:

| Module | Core Concept | Interactive 3D Model Components | Key Educational Step-by-Step |
| :--- | :--- | :--- | :--- |
| **Cell Structure**<br>*(Жасуша құрылысы)* | The fundamental structural and functional unit of all living organisms. | Cell membrane, Nucleus, Mitochondria, Endoplasmic Reticulum, Golgi Apparatus, Ribosomes. | Cell Membrane ➡️ Nucleus ➡️ Mitochondria ➡️ Endoplasmic Reticulum ➡️ Golgi Apparatus ➡️ Ribosomes. |
| **Heart & Circulation**<br>*(Жүрек жұмысы)* | The central powerhouse of the human circulatory system. | Right Atrium, Left Atrium, Right Ventricle, Left Ventricle, Aorta, Pulmonary Artery. | Heart Anatomy ➡️ Right Atrium ➡️ Right Ventricle ➡️ Left Atrium ➡️ Left Ventricle ➡️ Circulatory Cycle. |
| **Photosynthesis**<br>*(Фотосинтез)* | The chemical reaction converting light energy to organic sugars. | Leaf structures, Chloroplast, Light, CO₂, H₂O, C₆H₁₂O₆ (Glucose), O₂. | Light Energy ➡️ Water Absorption ➡️ Carbon Dioxide ➡️ Light Reaction ➡️ Calvin Cycle ➡️ Chemical Equation. |
| **DNA Structure**<br>*(ДНҚ құрылымы)* | The double helix containing the software code of life. | Double helix model, Complementary base pairing, Nucleotides. | Double Helix ➡️ Nucleotides ➡️ Complementary Pairing (A-T, G-C) ➡️ Gene Concept ➡️ Genetic Code ➡️ Replication. |

---

## 🛠️ Technology Stack

SenseLab utilizes a premium, state-of-the-art frontend and graphics architecture:

* **Framework**: [Next.js 16.1.6](https://nextjs.org/) (App Router, Server & Client Components)
* **Core Engine**: [React 19.2.3](https://react.dev/) & [TypeScript 5.7.3](https://www.typescriptlang.org/)
* **3D Graphics (WebGL)**:
  * [Three.js](https://threejs.org/) (High-performance web 3D rendering)
  * [@react-three/fiber](https://r3f.docs.pmnd.rs/getting-started/introduction) (React reconciler for Three.js)
  * [@react-three/drei](https://github.com/pmndrs/drei) (Useful helpers and camera/light wrappers for Three.js)
* **Styling & UI**:
  * [TailwindCSS](https://tailwindcss.com/) (Highly organized responsive and fluid utilities)
  * [Lucide React](https://lucide.dev/) (Modern vector icons)
  * [Radix UI](https://www.radix-ui.com/) & [Shadcn UI](https://ui.shadcn.com/) (Accessible base primitives)
* **State & Localization**: Custom React context providers (`LanguageProvider`, `AccessibilityProvider`, `ThemeProvider`).

---

## 📁 Repository Structure

```
├── app/
│   ├── about/            # Project background, team, research details, and contact form
│   ├── api/chat/         # API endpoint processing Gemini AI Tutor prompts
│   ├── inclusive/        # Detailed scientific & neuropedagogical rationale
│   ├── lab/              # The main virtual laboratory workspace hosting 3D layouts
│   ├── globals.css       # Core Tailwind setup and accessible theme custom styles
│   └── layout.tsx        # Global shell and context wrappers
├── components/
│   ├── models/           # Custom 3D Fiber components (cell-3d, dna-3d, heart-3d, photosynthesis-3d)
│   ├── ui/               # Reusable atomic Shadcn UI elements (buttons, inputs, cards)
│   ├── accessibility-*   # Accessibility settings panels and state providers
│   ├── lab-*             # Core subcomponents (quizzes, chat widgets, drag & drop, text-to-speech players)
│   ├── language-provider # Multilingual translation contexts and selectors
│   └── navbar & footer   # Persistent layouts
├── lib/
│   ├── ai-context.ts     # System prompts engineering logic
│   ├── lab-data-localized# Tri-lingual educational contents database
│   ├── translations.ts   # Core UI key translations mapping
│   └── utils.ts          # Styles merging helper scripts
```

---

## 🚀 Getting Started

### Prerequisites
* **Node.js**: `v18.x` or higher
* **Package Manager**: `pnpm` (recommended), `npm`, or `yarn`

### 1. Clone & Install Dependencies
```bash
git clone <repository-url>
cd <repository-dir>
pnpm install
```

### 2. Configure Environment Variables
Create a `.env.local` file in the root directory (based on `.env.example`):
```env
GEMINI_API_KEY=your_google_gemini_api_key_here

# Optional: Override the model used (defaults to sequential fallbacks starting at gemini-2.5-flash)
# GEMINI_MODEL=gemini-2.5-flash
```

### 3. Spin Up the Development Server
```bash
pnpm dev
# or: npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to experience the multisensory laboratory.

### 4. Build for Production
To validate compile checks and generate optimized production bundles:
```bash
pnpm build
pnpm start
```

---

## 🔬 Research & Academic Background

SenseLab is a pedagogical scientific project hosted at **Narxoz University** (Faculty of Restaurant and Hotel Business). The project analyzes and validates how immersive digital virtual spaces with multisensory feedback can alleviate educational barriers for students with special educational needs.

### 👥 Authors & Supervisors
* 👩‍🎓 **Baigalikyzy Aigerim** — Student researcher & lead developer.
* 👩‍🏫 **Rakhman Dina** — Scientific Supervisor.

### 📬 Contact & Support
* **Email**: [senselab@narxoz.kz](mailto:senselab@narxoz.kz)
* **Availability**: Weekdays, 9:00 - 18:00
* **Address**: Narxoz University, Almaty, Kazakhstan

---

<div align="center">
  <p><b>SenseLab — Feel the Biology</b> © 2026. All rights reserved.</p>
</div>
