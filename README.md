# UTTAM_OS | DevOps Engineer Portfolio

[![Portfolio CI](https://github.com/uttam9124/devops-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/uttam9124/devops-portfolio/actions/workflows/ci.yml)

**Live Portfolio:** https://devops-portfolio-nu-six.vercel.app

A cinematic, terminal-inspired DevOps portfolio showcasing
cloud infrastructure, automation, CI/CD, containerization,
and monitoring projects.

Developed by Uttam Kumar Behera, an aspiring DevOps Engineer.

## Lighthouse Audit Results

| Category | Score |
|----------|-------|
| Performance | 100/100 |
| Accessibility | 100/100 |
| Best Practices | 100/100 |
| SEO | 100/100 |

Scores recorded during a local production-preview audit.
Results may vary across devices and network conditions.

## Key Features

- Cinematic system boot animation
- Interactive 3D infrastructure globe
- Terminal-inspired user interface
- Responsive desktop and mobile design
- Professional profile and resume download
- Animated CI/CD pipeline visualization
- Interactive DevOps project showcase
- Education and professional training section
- Functional contact form powered by EmailJS
- GitHub and LinkedIn integration
- SEO metadata and robots.txt
- Lazy loading and optimized 3D rendering
- Reduced-motion accessibility support

## Technology Stack

| Technology | Purpose |
|------------|---------|
| React | Frontend application |
| Vite | Build and development tooling |
| Tailwind CSS | Styling |
| Three.js | 3D visualization |
| React Three Fiber | React-based 3D rendering |
| React Three Drei | 3D utilities |
| Framer Motion | UI animations |
| GSAP | Advanced animation tooling |
| Lucide React | Icons |
| EmailJS | Contact form email delivery |
| Git | Version control |
| ESLint | Code quality |

## Featured DevOps Projects

### SENTINEL
Automated Production Incident Response Platform.

### HELIOS
Automated Cloud Deployment Platform.

### DeploySafe
Intelligent Deployment Risk Analyzer.

### Container Guardian
Smart Docker Health Monitoring and Recovery System.

## System Architecture

```mermaid
flowchart TD
    A[Visitor Browser] --> B[React Portfolio]
    B --> C[Boot Screen]
    B --> D[Portfolio Sections]
    B --> E[Lazy Loaded 3D Globe]
    D --> F[DevOps Projects]
    D --> G[Resume and Profile]
    D --> H[Contact Form]
    H --> I[EmailJS]
    I --> J[Gmail Inbox]
```

## Project Structure

```text
devops-portfolio/
├── public/
│   ├── images/
│   │   └── profile.webp
│   ├── resume/
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── BootScreen.jsx
│   │   ├── Footer.jsx
│   │   ├── Globe.jsx
│   │   ├── Navbar.jsx
│   │   └── ProfileCard.jsx
│   ├── data/
│   │   └── projects.js
│   ├── sections/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Hero.jsx
│   │   ├── Projects.jsx
│   │   └── Skills.jsx
│   ├── styles/
│   │   └── global.css
│   ├── App.jsx
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Performance Optimization

- Dynamic imports using React.lazy and Suspense
- Separate JavaScript chunk for the 3D globe
- IntersectionObserver-based rendering optimization
- Background-tab animation suspension
- Reduced device pixel ratio for 3D rendering
- Optimized WebP profile image
- Minified production assets

The main JavaScript bundle was reduced from approximately
1,352 kB to 412 kB through code splitting, a reduction
of approximately 69.5% in the main bundle size.

The 3D visualization is loaded separately.

## Local Installation

Prerequisites: Node.js, npm, and Git.

Install dependencies:

```bash
npm ci
```

Create a `.env.local` file in the project root:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Never include private API keys in frontend environment
variables. VITE-prefixed variables are exposed to the browser.

Start the development server:

```bash
npm run dev
```

Open:

http://localhost:5173

## Code Quality and Production Build

```bash
npm run lint
npm run build
npm run preview
```

Production build output is generated in the `dist/` directory.

## Deployment

The application is designed for static hosting.

- Build command: npm run build
- Output directory: dist
- Environment variables: EmailJS configuration

Public deployment is pending.

## Author

**Uttam Kumar Behera**

Aspiring DevOps Engineer

- GitHub: https://github.com/uttam9124
- LinkedIn: https://www.linkedin.com/in/uttam-kumar-behera-13426a428/
- Email: uttamkumarbehera2004@gmail.com

## Project Status

- Frontend development: Completed
- Contact form integration: Completed
- Performance optimization: Completed
- Local Lighthouse audit: Completed
- GitHub publishing: Completed
- Public deployment: Completed (Vercel)

---

Built with React and a DevOps mindset.

## Production Verification

Live URL: https://devops-portfolio-nu-six.vercel.app

| Lighthouse Category | Production Score |
|---------------------|------------------|
| Performance | 100/100 |
| Accessibility | 100/100 |
| Best Practices | 100/100 |
| SEO | 100/100 |

Scores recorded during production Lighthouse audits
in Chrome Incognito mode. Results may vary.

### Validated Features

- Production website: HTTP 200
- HTTPS and HSTS enabled
- Resume PDF availability verified
- Profile image availability verified
- SEO robots.txt verified
- Live EmailJS contact form verified
- Responsive user interface verified
- GitHub Actions CI pipeline passed
- Vercel production deployment successful

### Deployment Workflow

Local Development -> GitHub -> GitHub Actions CI
                              -> Vercel Deployment

