"use client"

import { Dialog } from "@base-ui/react/dialog"
import { Check, Link, Plus, X } from "lucide-react"
import { useId, useState, useTransition } from "react"

import { Button } from "@/components/ui/button"

import { createLink } from "./actions"

export function CreateLinkDialog() {
  const [isOpen, setIsOpen] = useState(false)
  const [targetUrl, setTargetUrl] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [shortCode, setShortCode] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()
  const targetUrlId = useId()
  const errorId = useId()

  function handleOpenChange(nextOpen: boolean) {
    setIsOpen(nextOpen)
    if (!nextOpen) {
      setTargetUrl("")
      setError(null)
      setShortCode(null)
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)

    startTransition(async () => {
      const result = await createLink({ targetUrl })
      if (!result.success) {
        setError(result.error)
        return
      }

      setShortCode(result.shortCode)
    })
  }

  return (
    <Dialog.Root open={isOpen} onOpenChange={handleOpenChange}>
      <Button type="button" onClick={() => setIsOpen(true)}>
        <Plus data-icon="inline-start" aria-hidden="true" />
        Create link
      </Button>

      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-foreground/25 backdrop-blur-[1px]" />
        <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg border border-border bg-popover p-6 text-popover-foreground shadow-xl outline-none">
          <div className="flex items-start justify-between gap-4">
            <div>
              <Dialog.Title className="text-lg font-semibold">Create a short link</Dialog.Title>
              <Dialog.Description className="mt-1 text-sm text-muted-foreground">
                Paste the destination URL and we&apos;ll create a shareable short link.
              </Dialog.Description>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Close dialog"
              onClick={() => handleOpenChange(false)}
            >
              <X aria-hidden="true" />
            </Button>
          </div>

          {shortCode ? (
            <div className="mt-6 rounded-md border border-border bg-muted/50 p-4">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Check className="size-4 text-emerald-600" aria-hidden="true" />
                Link created
              </div>
              <p className="mt-2 font-mono text-sm text-foreground">/{shortCode}</p>
              <Button type="button" className="mt-4" onClick={() => handleOpenChange(false)}>
                Done
              </Button>
            </div>
          ) : (
            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label htmlFor={targetUrlId} className="text-sm font-medium">
                  Destination URL
                </label>
                <div className="relative">
                  <Link className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                  <input
                    id={targetUrlId}
                    type="url"
                    value={targetUrl}
                    onChange={(event) => setTargetUrl(event.target.value)}
                    placeholder="https://example.com/page"
                    required
                    autoFocus
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? errorId : undefined}
                    className="h-10 w-full rounded-md border border-input bg-background pr-3 pl-9 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20"
                  />
                </div>
                {error ? (
                  <p id={errorId} role="alert" className="text-sm text-destructive">
                    {error}
                  </p>
                ) : null}
              </div>
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => handleOpenChange(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={isPending}>
                  {isPending ? "Creating..." : "Create link"}
                </Button>
              </div>
            </form>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}