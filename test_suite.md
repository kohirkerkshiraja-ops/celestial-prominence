# Project AETHER - Crisis Simulation Test Suite

This test suite validates the multi-modal fusion, classification accuracy, and cross-lingual capability of the Active Handover Engine.

## Simulation 1: The Complex Multimodal Incident
**Input Formulation:** A photo of a burning building (JPEG) + A voice note containing loud sirens and frantic breathing (MP3/WAV). Text input is left totally blank.
**AETHER Pipeline Logic:**
1. **Fusion Analysis:** The Gemini model correlates the visual flames with the structural acoustics of sirens to determine a high-threat physical emergency without a single typed word.
2. **Execution Parameters:**
   - **`crisis_type`**: `FIRE` (or `STRUCTURAL`).
   - **`severity`**: `CRITICAL`.
   - **`live_action_link`**: `tel:911`
   - **`immediate_actions`**: Focuses on immediate evacuation geometry.
3. **Safety Verification Loop:** The UI renders Flash's evacuation payload instantly. In the background, `gemini-2.5-pro` double-checks the audio context to ensure no hidden audio anomalies (like a faint voice yelling "I'm trapped upstairs") were missed by Flash.

## Simulation 2: The Ambiguous Vision Assessment
**Input Formulation:** A blurry, low-light photo of a prescription medication bottle. Text input: "Should I take 3 of these?".
**AETHER Pipeline Logic:**
1. **Vision Refinement:** Flash natively handles image noise. It will attempt to OCR any legible text (e.g., mg dose, warnings).
2. **Execution Parameters:**
   - **`crisis_type`**: `MEDICAL`
   - **`severity`**: `HIGH` or `MODERATE`
   - **`what_to_avoid`**: "Do NOT take any pills without absolute identification."
   - **`live_action_link`**: Maps to Poison Control or Medical Consultation (e.g., `tel:18002221222`).
3. **Verification Mismatch Potential:** This is a prime candidate for the PRO verification loop to flag a mismatch if Flash hallucinates the blurry text. The UI will glow amber and state "PROCEED WITH CAUTION".

## Simulation 3: The Cross-Lingual Triage
**Input Formulation:** No media. Text Input: "Mi padre tiene mucho dolor en el pecho, le cuesta respirar y le duele el brazo izquierdo."
**AETHER Pipeline Logic:**
1. **Native Translation:** Gemini skips intermediate API translations and directly processes the symptomology.
2. **Execution Parameters:** 
   - **`crisis_type`**: `MEDICAL`.
   - **`severity`**: `CRITICAL` (Classic symptoms).
   - **`primary_issue`**: Suspected Myocardial Infarction / Heart Attack.
   - **`immediate_actions`**: Sit patient upright, chew aspirin (if not allergic), keep calm.
   - **`live_action_link`**: `tel:911`.
