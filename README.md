# Floreine Santos – Personal Portfolio Website

A complete, modern, and feminine personal portfolio built with **React**, **Tailwind CSS**, **Framer Motion**, and **Sanity Studio** as the CMS.

## ✨ Features

- **Frosted Pink Ice-Breaking Intro** — scroll-controlled crack animation that reveals the portfolio
- **Custom Pink Star Cursor** — with sparkle effects on click
- **Fully CMS-driven** — every piece of content is managed via Sanity Studio
- **Animated throughout** — Framer Motion scroll-triggered animations in every section
- **Responsive** — works on mobile, tablet, and desktop
- **Reduced-motion support** — animations simplified for accessibility

---

## 🗂️ Project Structure

```
WebsitePortfolio/
├── public/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── CustomCursor.jsx
│   │   ├── Footer.jsx
│   │   ├── FloatingSparkles.jsx
│   │   ├── IceBreakingIntro.jsx
│   │   ├── LoadingSpinner.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectDetailModal.jsx
│   │   ├── SectionHeader.jsx
│   │   └── SectionWrapper.jsx
│   ├── sections/          # Page sections
│   │   ├── HeroSection.jsx
│   │   ├── AboutSection.jsx
│   │   ├── SkillsSection.jsx
│   │   ├── ProjectsSection.jsx
│   │   ├── CertificationsSection.jsx
│   │   └── ContactSection.jsx
│   ├── hooks/
│   │   └── useSanity.js   # Reusable Sanity fetch hook
│   ├── sanity/
│   │   ├── client.js      # Sanity client + image URL builder
│   │   └── queries.js     # All GROQ queries
│   ├── utils/
│   │   └── fallbackData.js # Default content while Sanity loads
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── studio/                # Sanity Studio
│   ├── schemas/
│   │   ├── portfolioInfo.js
│   │   ├── skill.js
│   │   ├── project.js
│   │   ├── galleryItem.js
│   │   ├── certification.js
│   │   ├── experience.js
│   │   └── index.js
│   ├── sanity.config.js
│   └── package.json
├── .env                   # Environment variables (not committed)
├── .env.example
└── vite.config.js
```

---

## 🚀 Quick Start

### 1. Install frontend dependencies

```bash
npm install
npm run dev
```

The site runs at `http://localhost:5173` using fallback data until Sanity is connected.

---

## 🔧 Sanity Studio Setup

### Step 1: Create a Sanity project

Go to [sanity.io](https://sanity.io) and sign up or log in.

```bash
npm install -g @sanity/cli
sanity login
```

Then create a new project:
```bash
sanity init
```

Or use an existing project ID.

### Step 2: Install Sanity Studio dependencies

```bash
cd studio
npm install
```

### Step 3: Configure your project ID

Open `studio/sanity.config.js` and replace `'your_project_id_here'` with your actual project ID, **or** set it via environment variable.

Create `studio/.env`:
```
SANITY_STUDIO_PROJECT_ID=your_actual_project_id
SANITY_STUDIO_DATASET=production
```

### Step 4: Run Sanity Studio

```bash
cd studio
npm run dev
```

Studio runs at `http://localhost:3333`.

### Step 5: Connect the frontend to Sanity

In the root `.env` file, set:
```
VITE_SANITY_PROJECT_ID=your_actual_project_id
VITE_SANITY_DATASET=production
VITE_SANITY_API_VERSION=2024-01-01
```

Restart the dev server (`npm run dev`).

### Step 6: Enable CORS for local development

In your Sanity project dashboard at `sanity.io/manage`:
- Go to **API** → **CORS Origins**
- Add `http://localhost:5173`
- For production, add your Vercel URL

---

## 📝 Adding Content via Sanity Studio

Open Studio at `http://localhost:3333` and add content in this order:

### 1. Portfolio Information (required first)
- Fill in your name, title, greeting, intro
- Upload your Hero photo and About Me photo
- Upload your Resume PDF
- Add your email, LinkedIn URL, GitHub URL
- Set your education, university, year level, graduation date
- Add achievements (e.g. "Consistent Dean's Lister" with emoji 🏆)
- Add interests (e.g. "Data Science", "Machine Learning")

### 2. Technical Skills
Create one document per skill. Fields:
- Skill name (e.g. "Python")
- Category (choose from dropdown)
- Icon URL — paste a CDN URL for the technology icon, e.g.:
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg`
- Display order (1, 2, 3... to control order)

### 3. Featured Academic & Research Projects
Create one document per project. Upload:
- Cover image
- Multiple project screenshots
- Technologies (name + icon URL)
- Role, contributions, objectives, features, results
- Website URL and/or GitHub URL (leave blank to hide buttons)

### 4. Data Science & Analytics Gallery
Create one document per dashboard/analysis. Upload:
- Multiple images/screenshots
- Short description
- Tools used (simple text list)

### 5. Certifications
Create one document per certificate:
- Title
- Certificate image (upload the full certificate image)
- Display order

### 6. Experience
Create one document per role:
- Organization, position, location
- Start and end dates
- Description and responsibilities

---

## 🌐 Deployment to Vercel

### Frontend

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Set environment variables in Vercel project settings:
   - `VITE_SANITY_PROJECT_ID`
   - `VITE_SANITY_DATASET`
   - `VITE_SANITY_API_VERSION`
4. Deploy

### Sanity Studio

Deploy the Studio to Sanity's hosting:
```bash
cd studio
npm run deploy
```

This gives you a URL like `https://floreine-portfolio.sanity.studio`.

---

## 🎨 Color Palette

| Name | Hex | Usage |
|------|-----|-------|
| Blush Pink | `#F8E8EF` | Soft backgrounds |
| Soft Rose | `#E8C5D3` | Accents |
| Dusty Pink | `#C987A5` | Buttons, interactive elements |
| Dark Plum | `#75445F` | Headings, important text |
| Warm Cream | `#FFF9F5` | Main background |

---

## 🛠️ Tech Stack

- **React 18** + **Vite 8**
- **Tailwind CSS 3**
- **Framer Motion 15** — animations and scroll effects
- **Sanity v3** — CMS with GROQ queries
- **@portabletext/react** — rich text rendering
- **lucide-react** — icons
