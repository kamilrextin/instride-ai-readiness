# InStride AI Readiness Assessment

Interactive lead generation tool for InStride's "AI Readiness Illusion" research report.

**Live:** https://instride-ai-readiness.vercel.app

## Features

### 1. AI Readiness Assessment
- 5-question interactive assessment
- Scores organizations against industry benchmarks from the research
- Categories: Leadership Alignment, HR Ownership, Training Approach, Workforce Sentiment, ROI Tracking
- Personalized recommendations based on score

### 2. Lead Capture Gate
- Captures lead info before revealing results
- Fields: First Name, Last Name, Email, Company, Job Title
- Integrates with InStride's existing gated landing page for full report download

### 3. Interactive Scrollytelling Report
- Animated data visualizations (scroll-triggered)
- Key findings from the research:
  - AI preparedness gap (56% leaders vs 25% workers)
  - Training effectiveness barriers
  - 4 success factors for AI workforce readiness
  - Industry-specific insights (Healthcare, Retail/Service)
- Links to gated PDF download

## Tech Stack

- **React 19** + TypeScript
- **Vite** - Build tool
- **Motion** (Framer Motion) - Scroll animations
- **CSS Modules** - Scoped styling
- **Lucide React** - Icons

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Landing.tsx          # Home page with two CTAs
│   ├── Assessment.tsx       # 5-question assessment flow
│   ├── LeadCapture.tsx      # Lead form gate
│   ├── Results.tsx          # Score + recommendations
│   ├── Report.tsx           # Scrollytelling report
│   └── Logo.tsx             # InStride logo
├── utils/
│   └── scoring.ts           # Scoring algorithm with benchmarks
├── types.ts                 # TypeScript interfaces
├── App.tsx                  # Main app + view routing
└── index.css                # Global styles + CSS variables
```

## Scoring Algorithm

Based on benchmarks from the AI Readiness Illusion report:

| Category | High Score Condition | Benchmark |
|----------|---------------------|-----------|
| Leadership Alignment | Strong alignment | 60% report AI training effective |
| HR Ownership | CHRO-led initiatives | 54% effectiveness rate |
| Training Approach | Comprehensive training | 79% leader satisfaction |
| Workforce Sentiment | Positive employee outlook | 42% see advancement opportunity |
| ROI Tracking | Formal measurement | 2x more likely to report effectiveness |

## Brand Guidelines

- **Primary:** #1d1d1f (dark)
- **Accent:** #CE0019 (InStride red)
- **Background:** White with subtle blue gradient (#eef3ff)
- **Font:** Inter

## Deployment

Deployed on Vercel. Push to `main` for automatic deploys.

```bash
npx vercel --prod
```

## Links

- **Live App:** https://instride-ai-readiness.vercel.app
- **Gated Report LP:** https://get.instride.com/The-AI-readiness-illusion
- **InStride:** https://instride.com
