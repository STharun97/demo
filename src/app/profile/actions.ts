"use server";

import { generateResumeAndPortfolio } from "@/ai/flows/ai-resume-generation";

export async function generateAssetsAction(
    { profileData }: { profileData: string }
) {
    try {
        const response = await generateResumeAndPortfolio({ profileData });
        return {
            resume: response.resume,
            portfolio: response.portfolio,
            error: null,
        }
    } catch (error) {
        console.error(error);
        return {
            resume: null,
            portfolio: null,
            error: "Failed to generate assets. Please try again later."
        }
    }
}
