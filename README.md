# 🚀 Ritesh Dontha — Scrollytelling Portfolio

> **What is this?** A high-end personal portfolio website that plays a cinematic image animation as you scroll — like a movie that responds to your finger.
>
> **Built with love using:** Next.js 14, Framer Motion, HTML5 Canvas, and Tailwind CSS.

---

## 📖 Table of Contents

1. [Project High-Level Map](#-project-high-level-map)
2. [File Type Glossary](#-file-type-glossary-what-does-each-file-type-do)
3. [Folder Structure](#-folder-structure)
4. [File Anatomy Table](#-the-file-anatomy-table)
5. [How Everything Connects](#-where--how-we-used-it-the-storyline)
6. [The Launchpad (Setup & Deploy)](#-the-launchpad-deployment)
7. [Tech Stack](#-tech-stack)
8. [SEO & Job Board Optimization](#-seo--job-board-optimization)

---

## 🗺️ Project High-Level Map

**What is this project?**
A stunning, scroll-driven portfolio website for Ritesh Dontha. As the user scrolls down the page, a sequence of 120 images plays on a full-screen canvas — creating a cinema-like "scrollytelling" experience. Below the animation, the site showcases Ritesh's About section, Work Experience, Skills, Projects, and Contact info.

**Why was it built this way?**
Traditional portfolios are static pages with text and images. This project uses a **scroll-linked canvas animation** (similar to Apple's product pages) to create a memorable first impression. The entire site is server-rendered by Next.js for SEO, while Framer Motion handles buttery-smooth animations client-side.

---

## 📂 File Type Glossary (What Does Each File Type Do?)

Before diving into the files, here's a cheat sheet:

| File Extension | What It Is | Simple Analogy |
|----------------|-----------|----------------|
| `.tsx` | TypeScript + React component | **The Building Blocks** — Each `.tsx` file is a visual "piece" of the website (a navbar, a card, a section). TypeScript adds safety checks so you can't accidentally break things. |
| `.ts` | TypeScript logic file | **The Helper** — Pure logic files without visual elements. Think of them as backstage workers. |
| `.css` | Stylesheet | **The Wardrobe** — Controls how everything *looks*: colors, fonts, spacing, animations. |
| `.json` | Configuration / data file | **The Settings Menu** — Stores project settings, dependency lists, and rules. The app reads these to know how to behave. |
| `.mjs` | ES Module config | **The Rulebook** — Same as `.json` configs but written in modern JavaScript for tools that prefer it. |
| `.webp` | Image file | **The Film Frames** — The 120 images that make up the scroll animation. WebP is a compressed format (small file size, great quality). |
| `.txt` | Plain text file | **The Notice Board** — Simple instructions for web crawlers (robots.txt). |
| `.ico` | Icon file | **The Tiny Logo** — The small icon you see in browser tabs. |

---

## 📁 Folder Structure

```
portfolio/
├── public/                    # 🌍 Static files served directly to the browser
│   ├── robots.txt             # Instructions for search engine & job board crawlers
│   └── sequence/              # 📽️ The 120 WebP frames for the scroll animation
│       ├── frame_000_delay-0.066s.webp
│       ├── frame_001_delay-0.066s.webp
│       └── ... (up to frame_119)
│
├── src/                       # 💻 All source code lives here
│   ├── app/                   # 🏠 Next.js App Router (pages & config)
│   │   ├── globals.css        # 🎨 Global styles, animations, utility classes
│   │   ├── layout.tsx         # 📐 Root HTML wrapper (SEO, fonts, metadata)
│   │   ├── page.tsx           # 📄 The main homepage — assembles all components
│   │   ├── sitemap.ts         # 🗺️ Auto-generates sitemap.xml for search engines
│   │   └── favicon.ico        # 🔖 Browser tab icon
│   │
│   └── components/            # 🧩 Reusable UI building blocks
│       ├── ScrollyCanvas.tsx  # 🎬 THE STAR — Sticky canvas + image sequence
│       ├── Overlay.tsx        # ✍️ Parallax text over the canvas animation
│       ├── Navbar.tsx         # 🧭 Floating navigation bar
│       ├── About.tsx          # 👤 About section with stats
│       ├── Experience.tsx     # 💼 Work timeline (SMARTe, Cognizant)
│       ├── Skills.tsx         # 🛠️ Skill categories grid
│       ├── Projects.tsx       # 📂 Project showcase cards
│       ├── Contact.tsx        # 📧 Contact CTA section
│       ├── Footer.tsx         # 🔻 Footer with social links
│       ├── CustomCursor.tsx   # 🖱️ Animated cursor with glow trail
│       ├── GradientMesh.tsx   # 🌌 Background floating gradient blobs
│       ├── MagneticButton.tsx # 🧲 Wrapper that makes buttons follow cursor
│       └── ATSResume.tsx      # 📋 Hidden resume for job board crawlers
│
├── package.json               # 📦 Project info + dependency list
├── tailwind.config.ts         # 🎨 Tailwind CSS configuration
├── tsconfig.json              # ⚙️ TypeScript compiler settings
├── next.config.mjs            # ⚙️ Next.js framework settings
├── postcss.config.mjs         # ⚙️ CSS processing pipeline settings
└── .eslintrc.json             # 🔍 Code quality rules
```

---

## 🔬 The File Anatomy Table

### 📄 App Files (The Foundation)

| File | Nickname | Why It Exists | What's Inside |
|------|----------|---------------|---------------|
| `page.tsx` | **The Assembler** | Brings every component together into one page | Imports and stacks: Navbar → ScrollyCanvas → About → Experience → Skills → Projects → Contact → Footer → ATSResume |
| `layout.tsx` | **The Blueprint** | Wraps the entire site with HTML structure, fonts, and SEO metadata | Open Graph tags, Twitter Cards, JSON-LD structured data (Person schema), 30+ meta keywords, Google/LLM/job board crawler directives |
| `globals.css` | **The Wardrobe** | Defines the entire visual identity | Dark theme, custom scrollbar, `glass-card` class, `glow-button` hover effect, `text-shimmer` animation, `float-shadow` 3D hover, purple selection color |
| `sitemap.ts` | **The Map** | Tells search engines what pages exist | Auto-generates `/sitemap.xml` with all sections and their priorities |

### 🧩 Components (The Building Blocks)

| File | Nickname | Why It Exists | What's Inside |
|------|----------|---------------|---------------|
| `ScrollyCanvas.tsx` | **🎬 The Director** | Creates the scroll-linked cinema experience | A `500vh` tall container with a `sticky` canvas. Preloads 120 WebP frames. Maps scroll position (0%–100%) to frame index (0–119) using Framer Motion's `useScroll`. |
| `Overlay.tsx` | **✍️ The Storyteller** | Adds text that floats over the animation | Three parallax text sections that fade in/out at different scroll points: hero name (0%), tagline (30%), impact statement (60%). |
| `Navbar.tsx` | **🧭 The Navigator** | Lets users jump to any section | Floating glassmorphism bar with magnetic hover links. Turns frosted on scroll. Hamburger menu on mobile. |
| `About.tsx` | **👤 The Introduction** | Tells visitors who Ritesh is | Split layout: bold statement (left) + professional summary (right). Stats grid: "4+ Years", "2 Companies", "3 Domains", "100+ Test Suites". |
| `Experience.tsx` | **💼 The Timeline** | Shows work history | Vertical timeline with animated cards. SMARTe DaaS (current, purple dot) and Cognizant (VISA + CVS Healthcare sub-projects). |
| `Skills.tsx` | **🛠️ The Toolkit** | Displays technical skills | 6 color-coded categories (blue, purple, green, orange, pink, cyan) with hover-scaling cards and skill pills. |
| `Projects.tsx` | **📂 The Showcase** | Highlights key projects | 4 glassmorphism cards: VISA Payments, CVS Healthcare, SMARTe B2B, Automation Framework. Each has tech tags and a hover glow. |
| `Contact.tsx` | **📧 The Handshake** | Makes it easy to reach out | Large "Let's work together" CTA with email button. Cards for Email, Phone, LinkedIn, Location. Purple background glow. |
| `Footer.tsx` | **🔻 The Sign-Off** | Closes the page cleanly | RD branding, social icons (LinkedIn, GitHub, Email), smooth-scroll "Back to top" button. |
| `CustomCursor.tsx` | **🖱️ The Spotlight** | Replaces the boring default cursor | Spring-physics animated dot + purple glow trail. Grows when hovering links/buttons. Shrinks on click. Hidden on touch devices. |
| `GradientMesh.tsx` | **🌌 The Atmosphere** | Adds subtle ambient motion | Fixed canvas behind all content. 4 purple blobs slowly drifting with sine/cosine math. Creates a "living" background. |
| `MagneticButton.tsx` | **🧲 The Magnet** | Makes buttons feel interactive | Wrapper component. Any child element slightly follows the cursor when hovered, creating a "magnetic pull" effect. |
| `ATSResume.tsx` | **📋 The Secret Agent** | Gets Ritesh found on job boards | Visually hidden (`sr-only`) but fully crawlable semantic HTML resume. Schema.org microdata, `<time>` tags, job preferences, and career highlights for ATS parsers. |

### ⚙️ Config Files (The Settings)

| File | Nickname | Why It Exists | What's Inside |
|------|----------|---------------|---------------|
| `package.json` | **The Shopping List** | Lists all project dependencies | Next.js 14, React 18, Framer Motion, Tailwind CSS, React Icons, TypeScript, ESLint |
| `tailwind.config.ts` | **The Style Guide** | Configures Tailwind's design tokens | Content paths, theme extensions, plugin settings |
| `tsconfig.json` | **The Compiler Rules** | Tells TypeScript how strict to be | Path aliases (`@/` maps to `src/`), strict mode, JSX settings |
| `next.config.mjs` | **The Framework Rules** | Configures Next.js behavior | Currently minimal — ready for image optimization, redirects, etc. |
| `postcss.config.mjs` | **The CSS Pipeline** | Processes CSS before the browser sees it | Runs Tailwind CSS and Autoprefixer |
| `.eslintrc.json` | **The Code Cop** | Catches code quality issues | Extends Next.js recommended rules |
| `robots.txt` | **The Bouncer** | Controls which bots can visit | Allows all search engines, LLM crawlers (GPTBot, Claude), and job board bots (LinkedIn, Naukri, Indeed, Monster) |

---

## 🔗 Where & How We Used It (The Storyline)

Here's the journey of what happens when someone visits the site:

### Act 1: The First Impression (Loading)

```
User opens the website
        ↓
  layout.tsx loads
  (Sets up fonts, SEO metadata, JSON-LD structured data)
        ↓
  page.tsx renders
  (Assembles all 13 components in order)
        ↓
  GradientMesh starts painting
  (Purple blobs drift gently behind everything)
        ↓
  CustomCursor activates
  (Replaces default cursor with animated dot + glow)
        ↓
  ScrollyCanvas begins preloading 120 images
  (Shows "Loading sequence..." until ready)
```

### Act 2: The Scroll Cinema (Scrolling)

```
User starts scrolling
        ↓
  Framer Motion's useScroll() tracks position
  (0% = top, 100% = bottom of 500vh container)
        ↓
  useTransform() maps scroll → frame index
  (0% scroll = frame 0, 50% scroll = frame 60, 100% = frame 119)
        ↓
  Canvas draws the correct image
  (Object-fit: cover logic keeps it responsive)
        ↓
  Overlay.tsx fades text in/out
  ("Ritesh Dontha" → "Building bulletproof software" → "4+ years at scale")
        ↓
  Navbar turns frosted glass
  (Detects scroll > 50px, adds backdrop-blur)
```

### Act 3: The Portfolio Sections (Below the Fold)

```
Scroll animation completes (past 500vh)
        ↓
  About section slides in (whileInView)
  Stats shimmer with gradient animation
        ↓
  Experience timeline reveals
  Purple dot = current job, gray = past
        ↓
  Skills grid staggers in
  6 categories with color-coded borders
        ↓
  Projects cards appear
  Glassmorphism + purple glow on hover
        ↓
  Contact CTA with magnetic "Say Hello" button
        ↓
  Footer with "Back to top" smooth scroll
```

### The Hidden Layer: ATSResume

```
While the user sees the beautiful site...
        ↓
  Job board crawlers (LinkedIn, Naukri, Indeed) visit
        ↓
  robots.txt says: "Welcome! Crawl everything."
        ↓
  They find ATSResume.tsx content
  (Visually hidden but fully readable HTML)
        ↓
  They parse: name, skills, experience, job preferences
        ↓
  Ritesh appears in search results! 🎉
```

---

## 🚀 The Launchpad (Deployment)

### Prerequisites

Before you begin, make sure you have:

- **Node.js** (version 18 or higher) — [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- A code editor like **VS Code**

### Local Setup (Step-by-Step)

```bash
# 1. Clone or navigate to the project folder
cd "C:\Users\Ritesh.Dontha\Downloads\PS\ALL PS ADD HERE\Anti projects\portfolio"

# 2. Install all dependencies (reads package.json's "shopping list")
npm install

# 3. Start the development server
npm run dev

# 4. Open your browser and visit:
#    http://localhost:3000  (or http://localhost:3001 if 3000 is busy)
```

That's it! You should see the portfolio with the scrolling animation. 🎬

### Production Build

```bash
# Create an optimized, ready-to-deploy version
npm run build

# Preview the production build locally
npm start
```

### Deploy to Vercel (Recommended — Free)

Vercel built Next.js, so deployment is seamless:

1. Push your code to a **GitHub repository**
2. Go to [vercel.com](https://vercel.com/) and sign in with GitHub
3. Click **"Import Project"** → Select your repo
4. Vercel auto-detects Next.js — just click **"Deploy"**
5. Your site will be live at `your-project.vercel.app` in ~60 seconds

### Deploy to Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com/) → **"Add new site"** → **"Import from Git"**
3. Set the build command to: `npm run build`
4. Set the publish directory to: `.next`
5. Click **"Deploy"**

### Deploy with Docker

```dockerfile
# Create a Dockerfile in the project root:
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/package*.json ./
RUN npm ci --production
EXPOSE 3000
CMD ["npm", "start"]
```

```bash
# Build and run:
docker build -t ritesh-portfolio .
docker run -p 3000:3000 ritesh-portfolio
```

---

## 🛠️ Tech Stack

| Tool | Version | Role |
|------|---------|------|
| **Next.js** | 14.2 | React framework with server rendering & routing |
| **React** | 18 | UI component library |
| **TypeScript** | 5 | Type-safe JavaScript |
| **Tailwind CSS** | 3.4 | Utility-first CSS framework |
| **Framer Motion** | 12 | Animation library (scroll tracking, spring physics) |
| **React Icons** | 5.5 | Icon library (Feather icons) |
| **HTML5 Canvas** | Native | High-performance image rendering |

---

## 🔍 SEO & Job Board Optimization

This portfolio is optimized for maximum discoverability:

| Feature | What It Does |
|---------|-------------|
| **JSON-LD Person Schema** | Machine-readable profile data (name, skills, experience, education) |
| **Open Graph Tags** | Rich previews when shared on LinkedIn, Facebook |
| **Twitter Cards** | Large image previews on Twitter/X |
| **30+ Meta Keywords** | Matching job titles and locations searched by recruiters |
| **Dynamic Sitemap** | Auto-generated XML sitemap for Google/Bing |
| **robots.txt** | Explicitly allows 15+ crawler bots |
| **ATSResume Component** | Hidden semantic HTML resume parseable by all ATS systems |
| **Semantic HTML** | Proper `<article>`, `<section>`, `<time>`, `<address>` tags |

### Supported Crawlers

Search Engines: Google, Bing, DuckDuckGo, Yahoo, Baidu, Yandex
Job Boards: LinkedIn, Naukri, Indeed, Monster, CareerBuilder
LLM/AI: GPTBot, ChatGPT, Claude, Perplexity, Cohere, Google AI
Social: Facebook, Twitter, WhatsApp, Telegram

---

## 📝 License

This is a personal portfolio project. Feel free to use it as inspiration for your own portfolio!

---

<p align="center">
  Built with ❤️ by <strong>Ritesh Dontha</strong>
</p>
#   p o r t f o l i o  
 