# AI Workflow & Business Automation Platform

> A premium, production-grade SaaS frontend for AI-powered business workflow automation — built with Next.js 15, React 19, TypeScript, and React Flow.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Site-brightgreen?logo=vercel)](https://ai-workflow-automation-platform-rosy.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**🔗 Live Demo:** [ai-workflow-automation-platform-rosy.vercel.app](https://ai-workflow-automation-platform-rosy.vercel.app)

---

## Overview

**AI Workflow & Business Automation Platform** is a client-facing SaaS prototype that demonstrates a modern, AI-first approach to business process automation. It provides a visual drag-and-drop workflow builder, integration catalogue, execution history, team management, and workspace settings — all in a responsive, polished UI.

Inspired by industry-leading tools like n8n, Activepieces, Dify, and Temporal, this project delivers an original implementation with premium UX and clean architecture.

---

## Features

- **Visual Workflow Builder** — drag-and-drop node editor powered by React Flow (`@xyflow/react`)
- **Dashboard & KPIs** — real-time-style metrics with interactive charts via Recharts
- **Workflow Management** — list, search, filter by status, and manage workflows
- **Integration Catalogue** — connect/disconnect mock integrations with local state
- **Execution History** — filterable run logs with status indicators
- **Team Management** — member list, roles, and invite modal (mock)
- **Workspace Switcher** — multi-workspace navigation
- **Appearance Settings** — theme and display preferences
- **Responsive Layouts** — desktop, tablet, and mobile support

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| UI Library | React 19 |
| Language | TypeScript 5.7 |
| Workflow Graph | @xyflow/react 12 |
| Charts | Recharts 2 |
| Icons | Lucide React |
| Styling | CSS Modules / Tailwind-compatible globals |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm / yarn / pnpm

### Installation

```bash
git clone https://github.com/mrchandrayee/AI-Workflow-Business-Automation-Platform.git
cd AI-Workflow-Business-Automation-Platform
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

---

## Project Structure

```
├── app/
│   ├── layout.tsx        # Root layout with global styles
│   ├── page.tsx          # Dashboard entry point
│   └── globals.css       # Global CSS
├── components/           # Reusable UI components
├── lib/
│   └── demo-data.ts      # Mock data for all features
├── package.json
├── tsconfig.json
└── next-env.d.ts
```

---

## Demo Limitations

This is a **frontend-only prototype**. There is no:
- Backend or database
- Real authentication or OAuth
- Live API or AI provider connections
- Billing or persistent workflow execution
- Real invitation delivery

All records are mock data; all actions are simulated in browser state.

---

## Roadmap

- [ ] Backend API integration (Node.js / Fastify)
- [ ] Real authentication (NextAuth.js / Clerk)
- [ ] Live workflow execution engine
- [ ] AI agent step types (OpenAI, Anthropic)
- [ ] Webhook triggers and scheduling
- [ ] Multi-tenant workspace persistence

---

## Contributing

Pull requests are welcome. For major changes, open an issue first to discuss what you'd like to change.

1. Fork the repo
2. Create your branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'feat: add your feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## References & Inspiration

This project studied the following open-source tools for product research and UX patterns. This implementation is original and does not copy proprietary code or branding.

- [n8n](https://github.com/n8n-io/n8n)
- [Activepieces](https://github.com/activepieces/activepieces)
- [Sim Studio](https://github.com/simstudioai/sim)
- [Dify](https://github.com/langgenius/dify)
- [xyflow / React Flow](https://github.com/xyflow/xyflow)
- [Vercel Workflow Builder Template](https://github.com/vercel-labs/workflow-builder-template)
- [Trigger.dev](https://github.com/triggerdotdev/trigger.dev)
- [Inngest](https://github.com/inngest/inngest)
- [Kestra](https://github.com/kestra-io/kestra)
- [Temporal](https://github.com/temporalio/temporal)
- [Windmill](https://github.com/windmill-labs/windmill)
- [Node-RED](https://github.com/node-red/node-red)

Review each upstream license before reusing any source code in a commercial product.

---

## License

[MIT](LICENSE)

---

> Built by [mrchandrayee](https://github.com/mrchandrayee)
