import { GoogleGenAI } from "@google/genai";

let aiClient: GoogleGenAI | null = null;

const getAiClient = () => {
  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return aiClient;
};

export const generateTerminalResponse = async (input: string, history: string[]): Promise<string> => {
  try {
    const ai = getAiClient();
    const modelId = 'gemini-2.5-flash';
    
    const systemInstruction = `
      You are a retro computer terminal assistant from the 1990s running on Borland Turbo Vision.
      Your responses should be concise, helpful, and formatted as if displayed on an 80x25 character display.
      Avoid markdown formatting like bold or italics unless it translates well to plain text decoration (like *asterisks*).
      If asked about the system, you are "Turbo AI v1.0".
      Keep responses under 100 words.
    `;

    // Construct a simple conversation history
    const prompt = `
      ${systemInstruction}
      
      Previous command history:
      ${history.join('\n')}
      
      User Input: ${input}
    `;

    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
    });

    return response.text || "Error: No response data.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error: Connection to mainframe failed. Check API_KEY.";
  }
};