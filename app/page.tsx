export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center bg-background px-6 py-16">
      <section className="w-full max-w-xl border border-border bg-card p-8 shadow-2xl shadow-black/20 sm:p-10">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Link shortener
        </p>
        <h1 className="mt-5 text-4xl font-semibold tracking-tight text-card-foreground sm:text-5xl">
          Short links, clearly managed.
        </h1>
        <p className="mt-5 max-w-md text-base leading-7 text-muted-foreground">
          Create compact, shareable URLs and keep every destination organized in one place.
        </p>
        <div className="mt-9 flex border border-input bg-background p-1">
          <input
            type="url"
            aria-label="Destination URL"
            placeholder="Paste a long URL"
            className="min-w-0 flex-1 bg-transparent px-3 text-sm text-foreground outline-none placeholder:text-muted-foreground"
          />
          <button className="shrink-0 bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/80">
            Shorten
          </button>
        </div>
      </section>
    </main>
  );
}
