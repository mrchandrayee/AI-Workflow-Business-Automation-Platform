# AI Workflow & Business Automation Platform

> Responsive frontend prototype for an AI-first business workflow automation workspace, built with Next.js 15, React 19, TypeScript and React Flow.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Site-brightgreen?logo=vercel)](https://ai-workflow-automation-platform-rosy.vercel.app)

**Live demo:** https://ai-workflow-automation-platform-rosy.vercel.app

## Product overview

IAPFSAI Automation Studio demonstrates the user experience of a business automation product: create workflows, compose nodes visually, configure AI steps, test execution paths, review run history and manage an integration catalogue.

This repository is intentionally a **frontend demo**. It does not claim to provide a production workflow engine or real third-party connections.

## Working demo features

- Responsive workspace navigation and dashboard.
- Workflow list with search, status filters, create, duplicate, pause and activate actions.
- Visual React Flow builder with draggable node palette, connectable nodes, minimap and zoom controls.
- Per-workflow graph state saved in browser local storage.
- Editable trigger, AI, condition and action node properties.
- AI provider/model and prompt configuration UI with sample-only behavior.
- Templates that create distinct starter graphs.
- Step-by-step simulated execution, node status updates, sample output, failure simulation and retry.
- Execution history includes test runs created in the builder.
- Integration catalogue with clearly labelled local demo connection states.
- Team invitation and role UI with local demo records.
- Workspace name, theme and demo-data reset preferences.
- Light/dark themes and responsive tablet/mobile layouts.

## Demo limitations

The app runs entirely in the browser. The following are **not implemented or connected**:

- Backend API, database or server-side workflow persistence.
- Real authentication, session management or tenant isolation.
- OAuth authorization, API credentials or live integration requests.
- Live OpenAI/Anthropic model calls.
- Production workflow execution engine, queues, retries or scheduled jobs.
- Real webhook delivery, email sending or team invitation emails.
- Billing, usage metering or production access controls.

Local browser state makes the prototype interactive. Clearing browser storage or using another browser/device will not share demo data. Never enter production secrets or customer data.

## Technology

| Area | Technology |
|---|---|
| Framework | Next.js 15 App Router |
| UI | React 19 + TypeScript |
| Workflow canvas | @xyflow/react 12 |
| Charts | Recharts |
| Icons | Lucide React |
| Styling | Responsive global CSS |
| Demo persistence | Browser localStorage |
| Hosting | Vercel |
| CI | GitHub Actions |

## Project structure

```text
app/
  layout.tsx
  page.tsx
  globals.css
components/
  workflow/
    WorkflowBuilder.tsx
    WorkflowCanvas.tsx
lib/
  demo-data.ts
  workflow-types.ts
.github/
  workflows/
    deploy.yml
```

## Run locally

Requirements: Node.js 20+ and npm.

```bash
git clone https://github.com/mrchandrayee/AI-Workflow-Business-Automation-Platform.git
cd AI-Workflow-Business-Automation-Platform
npm ci
npm run dev
```

Open http://localhost:3000.

## Validation

```bash
npm run typecheck
npm run build
```

A push to `main` runs TypeScript validation and then builds/deploys the production site through Vercel. Pull requests run the TypeScript validation gate without deploying production.

## Production roadmap

1. Add authenticated API and database-backed workspace tenancy.
2. Implement encrypted credential storage and OAuth integrations.
3. Build a server-side workflow runtime with durable jobs, retries and observability.
4. Add real AI provider adapters, token metering and structured output validation.
5. Add webhook ingress, scheduling and event delivery.
6. Enforce role-based authorization on the server.
7. Add unit, integration and browser end-to-end tests.

## License

See [LICENSE](LICENSE).
