# Abhyaas AI

A responsive AI-inspired assessment and practice platform built with React + Vite.

## Features
- Student dashboard with progress overview
- Subject-wise practice sets
- Timed multiple-choice assessments
- Question navigation and answer review
- Score summary with topic-level feedback
- Local progress persistence using `localStorage`
- Responsive desktop and mobile layouts

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Important implementation note

This is a fresh reconstruction based on the limited project context available, not the original source code. The assessment engine and feedback are client-side demo logic. No real AI model, authentication service, database, or remote API is connected.

To connect a real AI service, create a secure backend endpoint and keep provider API keys on the server. Never put secret API keys in frontend code.
