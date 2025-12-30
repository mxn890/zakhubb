
import { GoogleGenAI, Type } from "@google/genai";
import { StatMetric, ChartDataPoint } from '../types';

/**
 * Initialize the Gemini AI client right before use to ensure 
 * the most up-to-date API key is used.
 */
const getAi = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("ZakVibe API Key is missing.");
  }
  return new GoogleGenAI({ apiKey });
};

/**
 * Generates a personalized outreach message for a lead.
 * Optimized for high impact and brevity.
 */
export const generateOutreachMessage = async (
  name: string,
  industry: string,
  contextData: string, 
  type: 'youtube' | 'company'
): Promise<string> => {
  try {
    const ai = getAi();
    const prompt = `Write a high-impact outreach message (max 50 words) to ${name}.
      Context: ${type === 'youtube' ? 'YouTube Creator' : 'Company'} in ${industry}.
      Recent Insight: ${contextData}.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "You are a professional business development representative for 'ZakVibe'. Goal: Propose a partnership or sponsorship. Tone: Casual but professional. Return ONLY the message text.",
        temperature: 0.7,
      },
    });

    return response.text || `Hi ${name}, I saw your work in ${industry} and would love to connect!`;
  } catch (error) {
    console.error("ZakVibe Outreach Error:", error);
    return `Hi ${name}, I'd love to chat about a potential partnership with ZakVibe.`;
  }
};

/**
 * Generates a structured email pitch with Subject and Body.
 * Uses JSON Schema for guaranteed structure.
 */
export const generateOutreachEmail = async (
  name: string,
  industry: string,
  contextData: string,
  type: 'youtube' | 'company'
): Promise<{ subject: string; body: string }> => {
  try {
    const ai = getAi();
    const prompt = `Write a cold email sponsorship pitch to ${name}.
      Context: ${type === 'youtube' ? 'YouTube Creator' : 'Company'} in ${industry}.
      Insight: ${contextData}.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "You are a professional outreach expert for ZakVibe. Tone: Professional, personalized, concise. Use placeholders like {{My_Name}} for sender. Body should be HTML friendly (use <br> for new lines).",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            subject: { type: Type.STRING, description: "Compelling email subject line" },
            body: { type: Type.STRING, description: "Professional email body with HTML line breaks" }
          },
          required: ["subject", "body"]
        }
      }
    });

    const jsonText = response.text;
    if (jsonText) {
      // Clean up markdown blocks if the model includes them despite JSON mode
      const cleanJson = jsonText.replace(/```json/g, '').replace(/```/g, '').trim();
      return JSON.parse(cleanJson);
    }
    throw new Error("Empty response");

  } catch (error) {
    console.error("ZakVibe Email Gen Error:", error);
    return {
      subject: `Partnership Opportunity with ${name}`,
      body: `Hi ${name},<br><br>I saw your work in ${industry} and was really impressed by ${contextData}.<br><br>We at ZakVibe would love to discuss a sponsorship.<br><br>Best,<br>{{My_Name}}`
    };
  }
};

/**
 * Generates an executive summary based on dashboard metrics.
 */
export const generateDashboardSummary = async (
  stats: StatMetric[],
  distribution: ChartDataPoint[]
): Promise<string> => {
  try {
    const ai = getAi();
    const statsStr = stats.map(s => `${s.title}: ${s.value}`).join(', ');
    const distStr = distribution.map(d => `Range ${d.range}: ${d.leads} leads`).join(', ');

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analyze: Stats: ${statsStr}. Distribution: ${distStr}.`,
      config: {
        systemInstruction: "You are a Chief Strategy Officer AI. Provide a 2-sentence executive summary. 1. Highlight the most positive trend. 2. Suggest one specific action item for the user. Tone: Professional, encouraging, and data-driven.",
      }
    });

    return response.text || "System is running smoothly. Focus on high-opportunity targets this week.";
  } catch (error) {
    console.error("ZakVibe Dashboard Error:", error);
    return "Welcome back! Your leads are growing steadily. Focus on high-opportunity targets this week.";
  }
};

/**
 * Generates recent activity logs for the dashboard.
 */
export const generateActivityInsights = async (): Promise<string[]> => {
  try {
    const ai = getAi();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Generate 3 short, realistic business intelligence dashboard activity log entries.",
      config: {
        systemInstruction: "Return exactly 3 lines of text, one entry per line. No numbering. Examples: 'New lead discovered: TechFlow Inc', 'Export to CSV completed'.",
      }
    });

    const text = response.text;
    if (!text) return ["Data sync completed", "New lead detected", "Report generated"];

    return text.split('\n').filter(line => line.trim().length > 0).slice(0, 3);
  } catch (error) {
    return [
      "System alert: Data sync pending",
      "New high-value lead detected in sector: SaaS",
      "User profile updated"
    ];
  }
};
