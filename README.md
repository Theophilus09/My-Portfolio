# Theophilus Taiwo Ajibade | Portfolio & Engineering Showcase

A responsive, high-performance portfolio application showcasing frontend engineering, responsive web architecture, and accessible UI systems. Built with a modern React, Vite, and TypeScript Single Page Application (SPA) frontend and a decoupled Node.js/Express contact micro-service powered by the Resend email API.

## Live Deployment
- **Frontend URL:** [https://theophilus-ajibade.vercel.app](https://theophilus-ajibade.vercel.app)
- **API Health Endpoint:** [https://theophilus-portfolio-api.onrender.com/health](https://theophilus-portfolio-api.onrender.com/health)

## Tech Stack
- **Frontend:** React, Vite, TypeScript, Tailwind CSS, Lucide Icons
- **Backend:** Node.js, Express, TypeScript, Resend API, CORS
- **Infrastructure:** Vercel (Frontend CI/CD), Render (Backend Web Service)

## Monorepo Architecture
- `client/`: Modern frontend SPA designed around an "Engineering Blueprint" aesthetic (drafting paper `#F4F1EA` light theme, drawing board `#0E0E0C` dark theme, hairline drafting grids, safety orange accent, drawing sheet labelling, alternating case-study rows, downloadable CV, and transactional contact form handling).
- `server/`: Express microservice managing cross-origin validation and email routing to Resend.

## Local Setup & Development

### Client
```bash
cd client
npm install
npm run dev
```

### Server
```bash
cd server
npm install
npm run dev
```
