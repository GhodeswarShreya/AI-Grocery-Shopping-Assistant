import { generateGroqResponse }
from "../providers/groq.provider";

export const askAI = async (
  userMessage: string
) => {
  return await generateGroqResponse(
    userMessage
  );
};