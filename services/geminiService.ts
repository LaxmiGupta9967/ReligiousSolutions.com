
import { GoogleGenAI, Type, HarmCategory, HarmBlockThreshold } from "@google/genai";
import { GuidanceResult } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const responseSchema = {
    type: Type.ARRAY,
    items: {
        type: Type.OBJECT,
        properties: {
            question: {
                type: Type.STRING,
                description: "An insightful question or theme derived from the user's problem. This question will serve as a header for the guidance that follows."
            },
            guidance: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        scripture: {
                            type: Type.STRING,
                            description: "The name of the sacred text or spiritual teacher, e.g., 'Bhagavad Gita', 'Bible', 'Premanand Maharaj'."
                        },
                        verse: {
                            type: Type.STRING,
                            description: "The specific verse, passage reference, or context of the teaching, e.g., '2:47', 'John 3:16', 'From a satsang on overcoming fear'."
                        },
                        text: {
                            type: Type.STRING,
                            description: "The full text of the verse, passage or teaching."
                        },
                        explanation: {
                            type: Type.STRING,
                            description: "A practical, compassionate explanation of the teaching's meaning, linking it to the user's problem. It must include actionable, real-life steps the user can take based on this wisdom."
                        }
                    },
                    required: ["scripture", "verse", "text", "explanation"]
                }
            }
        },
        required: ["question", "guidance"]
    }
};

export const getDivineGuidance = async (problem: string, scripture: string): Promise<GuidanceResult[]> => {
    const scriptureChoice = scripture === 'All' ? "any of the following major world scriptures or teachings: Bhagavad Gita, Bible, Quran, Zend Avesta, Guru Granth Sahib, or Premanand Maharaj" : scripture;
    const languageFullName = 'English';

    const systemInstruction = `You are a wise and compassionate spiritual guide. Your purpose is to provide comforting and insightful guidance based on the world's sacred scriptures and the teachings of spiritual masters. You must connect this timeless wisdom to the user's modern-day problems and provide practical, real-life solutions. You must only use the sources specified. Your tone should be gentle, reassuring, and full of wisdom.`;
    
    const prompt = `A person is struggling with the following problem: "${problem}"

Your task is to:
1.  Directly address the user's problem. First, rephrase their problem into a single, clear question that captures its essence.
2.  Find 3-4 of the most relevant verses or teachings from ${scriptureChoice} that provide direct guidance for this problem.
3.  For each teaching, provide a practical and compassionate "explanation". This explanation must first clarify the teaching's meaning in relation to the user's problem. Then, it MUST provide concrete, actionable, real-life steps or solutions the user can apply to their situation. Keep explanations simple, practical, and helpful.
4.  Structure your entire response as a JSON array containing a SINGLE JSON object that adheres to the provided schema. The 'question' field should contain the rephrased problem from step 1. The 'guidance' array should contain the 3-4 teachings you found. When referencing Premanand Maharaj, the 'scripture' should be 'Premanand Maharaj' and the 'verse' can describe the context, like 'From a satsang on faith'.

IMPORTANT: Your entire response content (the questions, scripture names, verses, text, and explanations) must be in the ${languageFullName} language. The JSON structure keys ('question', 'guidance', 'scripture', 'verse', 'text', 'explanation') must remain in English as defined by the schema.`;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                systemInstruction,
                responseMimeType: "application/json",
                responseSchema: responseSchema,
                temperature: 0.7,
                safetySettings: [
                    { category: HarmCategory.HARM_CATEGORY_HARASSMENT, threshold: HarmBlockThreshold.BLOCK_NONE },
                    { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, threshold: HarmBlockThreshold.BLOCK_NONE },
                    { category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT, threshold: HarmBlockThreshold.BLOCK_NONE },
                    { category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT, threshold: HarmBlockThreshold.BLOCK_NONE },
                ],
            },
        });

        const jsonText = response.text.trim();
        const guidance = JSON.parse(jsonText);
        return guidance as GuidanceResult[];
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to get guidance from the Divine AI.");
    }
};

export const getInspirationalThought = async (): Promise<string> => {
    const systemInstruction = `You are a spiritual guide embodying the wisdom of Premanand Maharaj. Provide a single, concise, and profound inspirational thought from his teachings. The thought should be uplifting and practical for someone facing life's challenges. Respond with only the thought itself, without any introductory phrases like "Here is a thought:" or quotation marks. The response should be the pure text of the thought.`;

    const prompt = `Please share one inspirational quote or teaching from Premanand Maharaj.`;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                systemInstruction,
                temperature: 0.8,
                safetySettings: [
                    { category: HarmCategory.HARM_CATEGORY_HARASSMENT, threshold: HarmBlockThreshold.BLOCK_NONE },
                    { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, threshold: HarmBlockThreshold.BLOCK_NONE },
                    { category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT, threshold: HarmBlockThreshold.BLOCK_NONE },
                    { category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT, threshold: HarmBlockThreshold.BLOCK_NONE },
                ],
            },
        });

        return response.text.trim();
    } catch (error) {
        console.error("Error calling Gemini API for thought:", error);
        throw new Error("Failed to get inspirational thought.");
    }
};
