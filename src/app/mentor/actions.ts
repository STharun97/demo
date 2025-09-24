"use server";

import { getAIMentorGuidance } from "@/ai/flows/ai-mentor-guidance";

export async function getAIMentorResponse(
  prevState: { message: string; error: string | null },
  formData: FormData
) {
  const query = formData.get("query") as string;

  if (!query) {
    return {
      message: "",
      error: "Please provide a query.",
    };
  }

  try {
    const response = await getAIMentorGuidance({ query });
    return {
      message: response.guidance,
      error: null,
    };
  } catch (error) {
    console.error(error);
    return {
      message: "",
      error: "Failed to get a response from the AI mentor.",
    };
  }
}
