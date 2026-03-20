# Project AETHER ⚡️

**A Universal Bridge Between Human Intent and Complex Systems**

> **Problem Statement Alignment:** Built to solve for immense societal benefit, AETHER is a Gemini-powered endpoint that takes chaotic, unstructured, real-world inputs—whether it is frantic voice notes, photos of traffic disasters, scattered weather/news reports, or a messy stack of medical history—and instantly converts them into **structured, verified, and life-saving actions.**

## 🌍 Overview
In high-stress scenarios (medical emergencies, structural fires, or dynamic disasters), the gap between recognizing danger and executing a complex response can be fatal. AETHER serves as a "Universal Triage Node". Rather than chatting with the user, AETHER processes multi-modal chaos (Image + Audio + Text) and uses Gemini Function Calling to generate a "Digital Handover Packet".

## 🚀 Key Features
- **The Active Handover Engine**: Converts panic into highly specific UI modules (`MEDICAL`, `FIRE`, `STRUCTURAL`, `LEGAL`) equipped with one-tap execution links (`tel:911`, geo-coordinates).
- **Multi-Modal Fusion**: Upload a photo of a crashing car alongside an audio clip of sirens; AETHER contextualizes both simultaneously in one pipeline.
- **The Flash-Pro Verification Loop**: Uses `gemini-2.5-flash` for sub-second rapid response, while asynchronously triggering `gemini-2.5-pro` in the background to double-check accuracy. If the Pro model detects a hallucination, the UI dynamically alerts the user.
- **Absolute Privacy (Zero-Persistence)**: Replaces traditional authentications with a one-click "Emergency Consent". No PII (names, SSNs) is ever logged to a database.

## 🛠️ Tech Stack
- **Framework:** Next.js 14 (App Router)
- **AI Engine:** Google AI SDK (`@google/generative-ai`)
- **Styling:** Tailwind CSS (Classic Minimalist 'Swiss' Design)
- **Deployment & Security:** Google Cloud Run (Containerized & Secret Manager API)

## ⚡️ Quick Start
1. Clone the repository and navigate to the root directory.
2. Install dependencies: `npm install`
3. Add your key to `.env.local`: `GEMINI_API_KEY=your_key_here`
4. Run the development server: `npm run dev`
5. Open [http://localhost:3000](http://localhost:3000)

---
*Built for the Gemini API Developer Challenge.*
