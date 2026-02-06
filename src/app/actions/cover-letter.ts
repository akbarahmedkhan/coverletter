"use server";

import { db } from "@/db";
import { coverLetters } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import OpenAI from "openai";

const client = new OpenAI({
    apiKey: process.env.GITHUB_TOKEN,
    baseURL: "https://models.inference.ai.azure.com",
});

export async function generateLetter(resume: string, jobDescription: string) {
    const { userId } = await auth();

    if (!userId) {
        throw new Error("Unauthorized");
    }

    if (!resume || !jobDescription) {
        throw new Error("Resume and Job Description are required");
    }

    try {
        const response = await client.chat.completions.create({
            model: "gpt-4o",
            messages: [
                {
                    role: "system",
                    content: "You are an expert career coach. Write a compelling, unique cover letter based on the provided resume and job description. Keep it professional, concise, and focused on impact.",
                },
                {
                    role: "user",
                    content: `RESUME:\n${resume}\n\nJOB DESCRIPTION:\n${jobDescription}`,
                },
            ],
            temperature: 0.7,
            max_tokens: 1000,
        });

        const generatedText = response.choices[0].message.content || "Failed to generate cover letter.";

        // Save to database
        const [newLetter] = await db.insert(coverLetters).values({
            userId,
            resumeText: resume,
            jobDescription,
            generatedText,
        }).returning();

        revalidatePath("/dashboard");

        return {
            success: true,
            data: newLetter,
        };
    } catch (error) {
        console.error("AI Generation Error:", error);
        return {
            success: false,
            error: "Failed to generate cover letter. Please check your API key.",
        };
    }
}

export async function getLetters() {
    const { userId } = await auth();
    if (!userId) return [];

    return await db.query.coverLetters.findMany({
        where: (letters, { eq }) => eq(letters.userId, userId),
        orderBy: (letters, { desc }) => [desc(letters.createdAt)],
    });
}

export async function getLetterById(id: string) {
    const { userId } = await auth();
    if (!userId) return null;

    return await db.query.coverLetters.findFirst({
        where: (letters, { eq, and }) => and(eq(letters.id, id), eq(letters.userId, userId)),
    });
}
