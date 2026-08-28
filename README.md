# SKYLINK INTELLIGENCE

> **Enterprise Infrastructure Intelligence & Orchestration Platform**
> 
> *Skylink detects that something is happening. QEVN AI investigates why, determines what needs attention, and coordinates the next action.*

---

## 1. Overview

SKYLINK INTELLIGENCE is an enterprise infrastructure operations platform demonstrating how QEVN adds an AI intelligence and orchestration layer on top of continuous infrastructure telemetry.

The platform demonstrates a complete, deterministic incident lifecycle:
**Detection → Autonomous Investigation → Traceable Engineering Evidence → Bayesian Risk Assessment → Human Engineering Approval → Work Order Dispatch → Technician Field Workbench → Audit Reporting.**

---

## 2. Core Capabilities & Routes

- **`/operations`** — **Infrastructure Operations Center**: Real-time fleet health across 5 transmission pylons, active anomaly alert, and 36-hour vibration deviation curve.
- **`/incidents/INV-2026-0047`** — **Incident Investigation Workspace**: 3-column command layout (Signal Intelligence, Multi-Agent Timeline, Traceable Evidence with RAG Context Drawer, Probable Causes, and Engineering Review Approval).
- **`/work-orders/WO-2026-0047`** — **Work Order Command**: Full lifecycle milestones, governing procedure `MP-B17-04`, and 4-point scope.
- **`/technician`** — **Technician Field Workbench**: Operational guidance, interactive 4-point verification checklist, findings input, and resolution submission.
- **`/knowledge`** — **Engineering Knowledge Base (RAG)**: Technical catalog (`MP-B17-04`, `TEM-04`, `SOP-MECH-07`, `MR-2026-0112`, `INC-2026-0019`) with full section drawer viewer.
- **`/reports`** — **Maintenance & Audit Report**: ISO 55000 style executive report with complete telemetry audit trail, engineer approval sign-off, technician checklist outcome, and print/PDF formatting.
- **`⌘K` / Ask AI** — **Ask Infrastructure AI**: Slide-over command panel with structured operational responses citing knowledge base sources.
- **Demo Controller** — Header quick-controls for live anomaly simulation, step jumping, and instant demo reset.

---

## 3. Tech Stack

- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS (Light Enterprise Industrial Design System)
- **Icons**: Lucide React
- **Architecture**: Deterministic 10-State Incident Engine with React Context simulation store

---

## 4. Getting Started

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (or configured port) in your browser.

### Production Build

```bash
npm run build
npm run start
```
