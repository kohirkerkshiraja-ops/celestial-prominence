"use server";

import { GoogleGenerativeAI, Part, SchemaType, FunctionDeclaration } from "@google/generative-ai";
import { SecretManagerServiceClient } from "@google-cloud/secret-manager";

// We will cache the API key if fetched from GCP
let API_KEY = process.env.GEMINI_API_KEY || "";

async function getApiKey() {
  if (API_KEY) return API_KEY;
  try {
    const client = new SecretManagerServiceClient();
    const projectId = process.env.GOOGLE_CLOUD_PROJECT || "your-project-id";
    const name = `projects/${projectId}/secrets/GEMINI_API_KEY/versions/latest`;
    const [version] = await client.accessSecretVersion({ name });
    API_KEY = version.payload?.data?.toString() || "";
    return API_KEY;
  } catch (_err) {
    console.warn("Failed to fetch from Secret Manager, relying on direct local env...");
    return process.env.GEMINI_API_KEY || "";
  }
}

export interface ActionPacket {
  crisis_type: "MEDICAL" | "FIRE" | "STRUCTURAL" | "LEGAL";
  severity: "CRITICAL" | "HIGH" | "MODERATE" | "LOW";
  primary_issue: string;
  immediate_actions: string[];
  what_to_avoid: string[];
  red_flags_to_watch: string[];
  live_action_link: string;
  disclaimer: string;
}

const triggerActionModule: FunctionDeclaration = {
  name: "triggerActionModule",
  description: "Identify the crisis type and build the Digital Handover Packet with precise instructions and a live action link.",
  parameters: {
    type: SchemaType.OBJECT,
    properties: {
      crisis_type: { type: SchemaType.STRING, description: "Must be exactly one of: MEDICAL, FIRE, STRUCTURAL, LEGAL" },
      severity: { type: SchemaType.STRING, description: "CRITICAL, HIGH, MODERATE, or LOW" },
      primary_issue: { type: SchemaType.STRING, description: "A concise summary of the primary emergency issue" },
      immediate_actions: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING }, description: "Step by step life-saving instructions" },
      what_to_avoid: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING }, description: "What NOT to do in this scenario" },
      red_flags_to_watch: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING }, description: "Things to watch out for" },
      live_action_link: { type: SchemaType.STRING, description: "A one-touch URI, e.g., 'tel:911', 'sms:1234?body=Help', or 'geo:0,0'" },
      disclaimer: { type: SchemaType.STRING, description: "A mandatory 'AI evaluation only' disclaimer" }
    },
    required: ["crisis_type", "severity", "primary_issue", "immediate_actions", "what_to_avoid", "red_flags_to_watch", "live_action_link", "disclaimer"]
  }
};

const SYSTEM_INSTRUCTION = `You are AETHER, the Active Handover Engine. Bridge real-world chaos to structured life-saving action.
Analyze the combined multimodal context and determine the crisis type.
You MUST output using the triggerActionModule function.
Provide a 'live_action_link' (tel, sms, etc) tailored to the immediate physical action needed.
REDACT PII. Names, SSNs, phone numbers must NOT exist in the output variables.`;

async function buildPartsFromFormData(formData: FormData): Promise<Part[]> {
  const textInput = (formData.get("textInput") as string) || "";
  const files = formData.getAll("files") as File[];
  
  const parts: Part[] = [{ text: `${SYSTEM_INSTRUCTION}\n\nUSER INPUT:\n${textInput || "No text provided."}` }];
  
  if (files && files.length > 0) {
    for (const file of files) {
      if (file.size > 5 * 1024 * 1024) throw new Error("A file exceeds the 5MB limit.");
      const arrayBuffer = await file.arrayBuffer();
      const base64Data = Buffer.from(arrayBuffer).toString("base64");
      parts.push({
        inlineData: { data: base64Data, mimeType: file.type }
      });
    }
  }
  return parts;
}

export async function processEmergency(formData: FormData) {
  try {
    const key = await getApiKey();
    if (!key) throw new Error("NO API KEY DETECTED. Check Secret Manager or environment.");
    const genAI = new GoogleGenerativeAI(key);
    // Flash for baseline speed execution
    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.5-flash",
      tools: [{ functionDeclarations: [triggerActionModule] }]
    });

    const parts = await buildPartsFromFormData(formData);
    const result = await model.generateContent({ contents: [{ role: "user", parts }] });
    
    // Find the function call in the response
    const fCall = result.response.functionCalls()?.[0];
    if (fCall && fCall.name === "triggerActionModule") {
      return { success: true, data: fCall.args as unknown as ActionPacket };
    }
    
    throw new Error("Gemini failed to trigger the required action function.");
  } catch (error: unknown) {
    const err = error as Error;
    return { success: false, error: err?.message || "Failed to process emergency input." };
  }
}

export async function verifyEmergency(formData: FormData) {
  try {
    const key = await getApiKey();
    if (!key) throw new Error("NO API KEY DETECTED.");
    const genAI = new GoogleGenerativeAI(key);
    // Pro for accurate secondary verification
    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.5-pro",
      tools: [{ functionDeclarations: [triggerActionModule] }]
    });

    const parts = await buildPartsFromFormData(formData);
    // Inject context telling Pro that it is verifying a prior call
    parts.unshift({ text: "YOU ARE IN VERIFICATION MODE. RE-EVALUATE THIS CONTEXT CAREFULLY INDEPENDENTLY. HIGHLIGHT ANY ERRORS OR OMISSIONS BY GENERATING A NEW HANDOVER PACKET." });
    
    const result = await model.generateContent({ contents: [{ role: "user", parts }] });
    const fCall = result.response.functionCalls()?.[0];
    if (fCall && fCall.name === "triggerActionModule") {
      return { success: true, verifiedData: fCall.args as unknown as ActionPacket };
    }
    throw new Error("Verification model failed to respond cleanly.");
  } catch (error: unknown) {
    const err = error as Error;
    return { success: false, error: err?.message || "Verification step failed." };
  }
}
