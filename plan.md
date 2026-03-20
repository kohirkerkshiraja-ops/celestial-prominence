# Project AETHER - Main Challenge Plan

## 0. Problem Statement Alignment
**The Mission:** Build a Gemini-powered App that solves for societal benefit by acting as a universal bridge between human intent and complex systems.
**The Solution:** A fully functional triage interface that ingests unstructured, messy, real-world inputs (voice, traffic, weather, news, photos or a messy stack of medical history) and instantly converts them into structured, verified, and life-saving actions via an Active Handover Engine.

## 1. Feature Upgrade: "The Active Handover Engine"
- **Function Calling Categorization**: Gemini will be equipped with function calling schemas strictly formatting the output into specific crisis categorizations: `MEDICAL`, `FIRE`, `STRUCTURAL`, or `LEGAL`.
- **Live Action Handover**: The payload will include an `action_link` (e.g., `tel:911`, `sms:1234?body=...`, or `geo:`) to create a one-tap transition from analysis to real-world execution.
- **Dynamic UI Modules**: The Next.js frontend will dynamically mount specialized components based on the returned `crisis_type`.

## 2. Multi-modal Pipeline
- **Batch Processing**: The frontend `ChaosUploader` handles unstructured reality (e.g., Image + Audio + Text) in a single pass.
- **Context Synthesis**: In the Next.js Server Action, all incoming data modalities are parsed into `Part` arrays and sent simultaneously to Gemini, allowing accurate cross-reference (e.g., analyzing sirens in audio against fire in an image).

## 3. The "Flash-Pro" Hybrid Logic (Safety Warning Loop)
- **Speed First (gemini-2.5-flash)**: The chaos input is first routed to Flash to generate the sub-second baseline Handover Packet.
- **Verification (gemini-2.5-pro)**: If Flash assesses the situation as `CRITICAL` or `HIGH` severity, the same context is instantly sent to the Pro model in the background to ensure absolute accuracy.
- **Conflict Flagging**: If the Pro model disagrees structurally with Flash’s immediate actions or severity, the UI dynamically patches the state to display a strict "**Proceed with Caution**" warning.

## 4. Enhanced Security Architecture
- **Google Cloud Secret Manager**: Integration of GCP Secret Manager to securely retrieve the `GEMINI_API_KEY` at runtime.
- **Containerization**: A `Dockerfile` and `next.config.mjs` standalone optimization ensuring perfect portability onto Google Cloud Run.

## 5. System Instructions 2.0
> "You are AETHER, the Active Handover Engine. You act as a universal bridge between human intent and complex systems. Analyze the combined multimodal chaos (voice, traffic, weather, history) and instantly convert it into verified life-saving action. Redact all PII immediately."
