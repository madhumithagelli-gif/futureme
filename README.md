# ⚡ FutureMe — Temporal Dialogue Platform

FutureMe is a premium, fully local personal reflection system designed to bridge current realities with targeted future projections. Utilizing **Google Gemini AI**, the application constructs an adaptive, highly-empathetic dialogue engine representing your future self years down the timeline.

---

## Key Features

1. **AI Future Self Synthesis**: Direct, continuous integration with Gemini API to simulate deep past-self dialogues based on value alignments, anxiety maps, and journal logs.
2. **Onboarding Evaluation Matrix**: A multi-stage glassmorphism wizard that captures your name, age milestones, professional focus, core psychological anchors, and raw daily journals.
3. **Chronological Memory Vault**: An encrypted-looking timeline database where you can log key lifecycle incidents, breakthroughs, or hard choices that your future self will dynamically refer to during conversations.
4. **Goal Calibration Telemetry**: An interactive goal slot system charting milestones across 1, 5, 10, and 20 years, complete with real-time velocity calculations and motivational critiques.
5. **Interactive Landing Page**: A stunning dark-theme glassmorphism experience backed by an floating vector particle canvas, typewriter preview sequences, and a dynamic timeline age matrix.

---

## Technology Stack

- **Backend**: Node.js + Express.js
- **Artificial Intelligence**: `@google/generative-ai` (Gemini API Integration)
- **Frontend**: Single Page Application (SPA) architecture utilizing Vanilla HTML5, premium responsive CSS3 grids, and highly-optimized native JS.
- **Persistence**: Flat-file JSON Database (`db.json`) for seamless local state survival.

---

## Setup & Operation Guide

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed (v18+ recommended).

### 2. Environment Configuration
The project is pre-configured with the Gemini API key in the `.env` file under the root folder:
```env
PORT=3000
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

### 3. Installation
Open your terminal in the `futureme` directory and install dependencies:
```bash
npm install
```

### 4. Running the Platform
Start the local server in development mode:
```bash
npm run dev
```

Your terminal will display:
```
=======================================================
 FUTUREME TEMPORAL LINK RUNNING ON: http://localhost:3000
 ENV Configuration: Gemini API Connected
=======================================================
```

Open your browser and navigate to: **[http://localhost:3000](http://localhost:3000)**

---

## Platform Workflow Breakdown

1. **Onboarding Quiz**: Click **Start Your Journey** on the landing page. Input your current and future targeted age offsets. Mark up to 4 values chips. Be raw and unfiltered in your anxiety and journal inputs.
2. **Calibration Engine**: Watch the simulated mapping matrix analyze your cognitive vectors.
3. **Chat Hub**: Click the vertical Dialogue Hub tab to start talking to your future self. Type a question or express an anxiety. Your future self responds with deeply contextual, empathetic operational guidance.
4. **Encrypting Memories**: Go to **Memory Vault**. Log significant breakthroughs. Notice how future conversations begin integrating these events.
5. **Calibrating Milestones**: Go to **Goal Telemetry**. Establish achievements. Toggle checkboxes to see your chronological velocity rise and unlock higher caliber critiques from your future self.
