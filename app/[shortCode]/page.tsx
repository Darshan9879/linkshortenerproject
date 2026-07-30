import { and, eq, sql } from "drizzle-orm"
import { notFound, redirect } from "next/navigation"

import { db } from "@/db"
import { links } from "@/db/schema"

interface ShortLinkPageProps {
  params: Promise<{ shortCode: string }>
}

export default async function ShortLinkPage({ params }: ShortLinkPageProps) {
  const { shortCode } = await params
  const [link] = await db
    .update(links)
    .set({ clicks: sql`${links.clicks} + 1` })
    .where(and(eq(links.short_code, shortCode), eq(links.is_active, true)))
    .returning({ targetUrl: links.target_url })

  if (!link) {
    notFound()
  }

  const targetUrl = new URL(link.targetUrl)
  if (targetUrl.protocol !== "http:" && targetUrl.protocol !== "https:") {
    notFound()
  }

  redirect(targetUrl.toString())
}