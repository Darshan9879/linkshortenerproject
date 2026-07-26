export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-900">
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <p className="text-sm font-medium uppercase tracking-wide text-slate-500">Link shortener</p>
            <h1 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
              Short links that work for teams and creators
            </h1>
            <p className="text-lg text-slate-700 mb-6">
              Create memorable short links, manage redirects, and view lightweight analytics — all with a privacy-first approach and a tiny, fast UI.
            </p>
            <div className="flex gap-3">
              <a href="/dashboard" className="inline-block bg-slate-900 text-white px-5 py-3 rounded-md shadow hover:opacity-95">Get started</a>
              <a href="#features" className="inline-block border border-slate-200 text-slate-900 px-5 py-3 rounded-md hover:bg-slate-50">See features</a>
            </div>
          </div>

          <div className="flex-1">
            <div className="rounded-xl bg-white p-6 shadow-md">
              <h3 className="font-semibold mb-3">Example short link</h3>
              <div className="text-sm text-slate-600">Original: https://example.com/very/long/path/with/params</div>
              <div className="mt-4 p-3 bg-slate-50 rounded">
                <div className="text-lg font-medium">https://lnk.sh/abc123</div>
                <div className="text-xs text-slate-500">Clicks: 1,234 • Created: 3 days ago</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="border-t border-slate-100 py-16">
        <div className="max-w-6xl mx-auto px-6 grid gap-8 grid-cols-1 md:grid-cols-3">
          <FeatureCard title="Shorten links">Create branded short links with custom slugs and fast redirects.</FeatureCard>
          <FeatureCard title="Analytics">View click counts, referrers, and geographic insights with minimal noise.</FeatureCard>
          <FeatureCard title="Teams & Access">Invite teammates, manage permissions, and share link ownership.</FeatureCard>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-semibold mb-4">Ready to shorten your first link?</h2>
          <p className="text-slate-600 mb-6">Sign up or sign in to create links, view analytics, and manage your workspace.</p>
          <div className="flex justify-center gap-4">
            <a href="/sign-up" className="bg-emerald-600 text-white px-6 py-3 rounded-md">Sign up</a>
            <a href="/sign-in" className="border border-slate-200 px-6 py-3 rounded-md">Sign in</a>
          </div>
        </div>
      </section>
    </main>
  );
}

function FeatureCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <h4 className="font-medium mb-2">{title}</h4>
      <p className="text-slate-600 text-sm">{children}</p>
    </div>
  );
}
