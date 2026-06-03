import { generateGroqResponse }
from "../providers/groq.provider";

export const generateResponse =
  async (
    userMessage: string,
    toolResult: any
  ) => {

    const prompt = `
You are a shopping assistant for Shoppers Mart.

User Message:
${userMessage}

Tool Result:
${JSON.stringify(toolResult)}

Generate a short natural response.

Do not invent information.
Use only the tool result.
`;

    const response =
      await generateGroqResponse(
        prompt
      );

    return response;
};