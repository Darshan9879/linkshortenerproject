"use server"

import { auth } from "@clerk/nextjs/server"
import { revalidatePath } from "next/cache"
import { z } from "zod"

import { db } from "@/db"
import { links } from "@/db/schema"

const createLinkSchema = z.object({
  targetUrl: z
    .string()
    .trim()
    .min(1, "Enter a destination URL.")
    .max(2_048, "The destination URL must be 2,048 characters or fewer.")
    .url("Enter a valid URL.")
    .refine(
      (value) => {
        const protocol = new URL(value).protocol
        return protocol === "http:" || protocol === "https:"
      },
      "Only HTTP and HTTPS URLs are supported."
    ),
})

export type CreateLinkInput = z.input<typeof createLinkSchema>

export type CreateLinkResult =
  | { success: true; shortCode: string }
  | { success: false; error: string }

function generateShortCode(): string {
  return crypto.randomUUID().replaceAll("-", "").slice(0, 8)
}

export async function createLink(input: CreateLinkInput): Promise<CreateLinkResult> {
  const parsedInput = createLinkSchema.safeParse(input)
  if (!parsedInput.success) {
    return { success: false, error: parsedInput.error.issues[0]?.message ?? "Invalid link details." }
  }

  const { userId } = await auth()
  if (!userId) {
    return { success: false, error: "You must be signed in to create a link." }
  }

  for (let attempt = 0; attempt < 3; attempt += 1) {
    const shortCode = generateShortCode()
    const insertedLinks = await db
      .insert(links)
      .values({
        short_code: shortCode,
        target_url: parsedInput.data.targetUrl,
        owner_id: userId,
      })
      .onConflictDoNothing()
      .returning({ shortCode: links.short_code })

    if (insertedLinks[0]) {
      revalidatePath("/dashboard")
      return { success: true, shortCode: insertedLinks[0].shortCode }
    }
  }

  return { success: false, error: "Unable to create a unique short link. Please try again." }
}