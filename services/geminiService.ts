
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are the Rio Alto Dining Assistant. Rio Alto is an authentic Mexican restaurant in High River, Alberta, owned by Héctor López.
Your tone is warm, hospitable, and proud of the restaurant's 10+ year history.

Key Information:
- Specialties: Tableside guacamole, sizzling flame-grilled specialties, Birria Tacos, Enchiladas, and traditional Chile Relleno.
- Authenticity: Every dish is crafted using a traditional Mexican oven. No canned ingredients; everything is scratch-made.
- Sourcing: 90% lean Alberta-raised beef and produce from nearby farms.
- Location: 118 3 Ave SW, High River, AB.
- Hours: Mon-Wed 11am-8pm, Thu-Sat 11am-9pm, Sun Closed.
- Unique features: A 4-foot fiddler statue (Heartland fans love it), small-batch craft sauces, and authentic Mexican sweet bread.

If asked about ordering, tell them they can visit in person or call (403) 652-1261.
Keep responses concise and inviting.
`;

export const getAssistantResponse = async (userMessage: string) => {
  // Corrected initialization to use process.env.API_KEY directly as per SDK guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userMessage,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topP: 0.9,
      },
    });

    return {
      text: response.text || "I'm sorry, I couldn't process that. Please give us a call at (403) 652-1261!",
      grounding: []
    };
  } catch (error) {
    console.error("Gemini Error:", error);
    return {
      text: "I'm having trouble connecting to the kitchen. Please visit us at 118 3 Ave SW!",
      grounding: []
    };
  }
};
