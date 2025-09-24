"use server";

import { getAIMentorGuidance, AIMentorGuidanceInput } from "@/ai/flows/ai-mentor-guidance";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export async function getAIMentorResponse(
  prevState: { messages: Message[], error: string | null },
  formData: FormData
) {
  const query = formData.get("query") as string;
  const historyString = formData.get("history") as string;
  const history: Message[] = historyString ? JSON.parse(historyString) : [];

  if (!query) {
    return {
      messages: history,
      error: "Please provide a query.",
    };
  }

  const newHistory: Message[] = [...history, { role: "user", content: query }];

  try {
    // The history for the AI should not include the very first welcome message.
    // It should also not include the current query, which is passed separately.
    const aiHistory = history.slice(1);

    const input: AIMentorGuidanceInput = { 
      query,
      history: aiHistory
    };
    
    const response = await getAIMentorGuidance(input);
    
    const updatedHistory = [...newHistory, { role: "assistant" as const, content: response.guidance }];

    return {
      messages: updatedHistory,
      error: null,
    };
  } catch (error) {
    console.error(error);
    const updatedHistory = [...newHistory, { role: "assistant" as const, content: "Sorry, I encountered an error. Please try again." }];
    return {
      messages: updatedHistory,
      error: "Failed to get a response from the AI mentor.",
    };
  }
}
