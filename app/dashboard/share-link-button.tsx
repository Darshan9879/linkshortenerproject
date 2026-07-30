"use client"

import { Check, Share2 } from "lucide-react"
import { useState } from "react"

import { Button } from "@/components/ui/button"

interface ShareLinkButtonProps {
  shortCode: string
}

export function ShareLinkButton({ shortCode }: ShareLinkButtonProps) {
  const [isCopied, setIsCopied] = useState(false)

  async function handleShare() {
    const shortUrl = new URL(`/${shortCode}`, window.location.origin).toString()

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Shared short link",
          url: shortUrl,
        })
        return
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return
        }
      }
    }

    await navigator.clipboard.writeText(shortUrl)
    setIsCopied(true)
    window.setTimeout(() => setIsCopied(false), 2_000)
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      aria-label={isCopied ? "Short link copied" : "Share short link"}
      onClick={handleShare}
    >
      {isCopied ? <Check data-icon="inline-start" aria-hidden="true" /> : <Share2 data-icon="inline-start" aria-hidden="true" />}
      {isCopied ? "Copied" : "Share"}
    </Button>
  )
}