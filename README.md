# Meeting Transcription & Insights

![Meeting Transcription & Insights Preview](./assets/preview.svg)

> **Productivity AI (MINOR PROJECT 12)** · Part of the [BHOWMAVERSE](https://github.com/bhowmay-tech/bhowmaverse) Project Ecosystem by **Gagan Sai Sarva Bhowma**.

## Problem Statement

Long team meetings bury key decisions, owners, and deadlines inside noisy transcripts.

## Solution

Parses speaker-labeled transcripts, measures talk-time share per participant, extracts action items with detected owners and due dates, and builds a crisp decision summary.

## Key Features

- Speaker-turn diarization & talk-ratio bar chart
- Automated action-item, owner & deadline detection
- Decision / milestone extractor
- One-click downloadable Markdown meeting notes
- Sample engineering standup transcript

## Architecture

```mermaid
flowchart LR
  UI["Interactive Web UI (HTML/CSS/JS)"] --> API["Node.js REST API (server.mjs)"]
  API --> ENGINE["Core Engine (src/engine.mjs)"]
  ENGINE --> DEMO["Deterministic Local Demo / Algorithmic Mode"]
  ENGINE -. Optional env key .-> EXT["External AI API (Optional)"]
```

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for module responsibilities and extension points.

## Tech Stack

- **Node.js**
- **NLP Extraction**
- **Diarization Parser**
- **REST API**
- **HTML/CSS/JS**

## Getting Started

### Prerequisites
- Node.js **18+** (zero external npm install required — runs natively using Node built-ins)

### Installation & Run

```bash
git clone https://github.com/bhowmay-tech/meeting-transcription-insights.git
cd meeting-transcription-insights
cp .env.example .env   # optional — demo/algorithmic mode works out of the box
npm start
```

Open **http://localhost:4112** in your browser.

### Run Automated Tests

```bash
npm test
```

## Environment Variables (Optional)

| Variable | Description | Default |
|---|---|---|
| `PORT` | HTTP server port | `4112` |
| `AI_API_KEY` | Optional external AI API key for enhanced synthesis | _(not set — local engine active)_ |

> Never commit `.env` files or API keys.

## License

MIT License — see [LICENSE](./LICENSE).
