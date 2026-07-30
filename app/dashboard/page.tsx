import { redirect } from 'next/navigation'
import { auth } from '@clerk/nextjs/server'
import { desc, eq } from 'drizzle-orm'

import { db } from '@/db'
import { links } from '@/db/schema'

import { CreateLinkDialog } from './create-link-dialog'
import { ShareLinkButton } from './share-link-button'

export default async function DashboardPage() {
  const { userId } = await auth()
  if (!userId) redirect('/')

  const userLinks = await db
    .select()
    .from(links)
    .where(eq(links.owner_id, userId))
    .orderBy(desc(links.created_at))

  return (
    <main className="min-h-full bg-background">
      <div className="mx-auto w-full max-w-5xl px-6 py-10 sm:py-14">
        <header className="border-b border-border pb-7">
          <p className="text-sm font-medium text-muted-foreground">Dashboard</p>
          <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight">Your links</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                {userLinks.length === 1
                  ? '1 link in your workspace'
                  : `${userLinks.length} links in your workspace`}
              </p>
            </div>
            <CreateLinkDialog />
          </div>
        </header>

        {userLinks.length === 0 ? (
          <section className="py-16 text-center">
            <h2 className="text-lg font-semibold">No links yet</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Links you create will appear here.
            </p>
            <div className="mt-5 flex justify-center">
              <CreateLinkDialog />
            </div>
          </section>
        ) : (
          <section className="py-6" aria-labelledby="links-list-heading">
            <h2 id="links-list-heading" className="sr-only">
              Your shortened links
            </h2>
            <ul className="divide-y divide-border rounded-lg border border-border bg-card">
              {userLinks.map((link) => (
                <li key={link.id} className="grid gap-4 p-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:px-5">
                  <div className="min-w-0">
                    <a
                      href={`/${link.short_code}`}
                      className="font-mono text-sm font-medium text-foreground underline-offset-4 hover:text-primary hover:underline"
                    >
                      /{link.short_code}
                    </a>
                    <a
                      href={link.target_url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 block truncate text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                    >
                      {link.target_url}
                    </a>
                  </div>
                  <div className="flex items-center gap-4 sm:gap-6">
                    <dl className="flex gap-6 text-sm sm:text-right">
                      <div>
                        <dt className="text-muted-foreground">Clicks</dt>
                        <dd className="mt-0.5 font-medium">{link.clicks}</dd>
                      </div>
                      <div>
                        <dt className="text-muted-foreground">Created</dt>
                        <dd className="mt-0.5 font-medium">
                          {link.created_at.toLocaleDateString(undefined, {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </dd>
                      </div>
                    </dl>
                    <ShareLinkButton shortCode={link.short_code} />
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </main>
  )
}
