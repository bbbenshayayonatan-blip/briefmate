import { Link, createFileRoute } from "@tanstack/react-router";
<<<<<<< HEAD

export const Route = createFileRoute("/")({
  component: LandingPage,
});

function LandingPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      {/* Header / Nav */}
      <header className="border-b border-gray-200 dark:border-gray-800">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-indigo-600 dark:text-indigo-400">BriefMate</span>
          </div>
          <nav className="flex items-center gap-4">
            <Link to="/auth/login" className="text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100">
              Log in
            </Link>
            <Link to="/auth/signup" className="btn-primary text-sm">
              Get started
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex-1">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
              <span className="h-2 w-2 rounded-full bg-indigo-500" />
              Never miss a detail from your Zoom calls
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl dark:text-gray-100">
              Your Zoom meetings,{" "}
              <span className="text-indigo-600 dark:text-indigo-400">summarized by AI</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-400">
              Record your Zoom meetings and get instant AI-powered summaries, transcripts,
              action items, and key decisions — no more manual note-taking.
            </p>
            <div className="mt-10 flex items-center justify-center gap-4">
              <Link to="/auth/signup" className="btn-primary text-base px-6 py-3">
                Start for free
              </Link>
              <a href="#how-it-works" className="btn-secondary text-base px-6 py-3">
                How it works
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="border-t border-gray-200 bg-gray-50 py-20 dark:border-gray-800 dark:bg-gray-900/50">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
            How it works
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Three simple steps to never take meeting notes again.
          </p>
          <div className="mt-16 grid gap-8 sm:grid-cols-3">
            {steps.map((step, i) => (
              <div key={step.title} className="card text-left">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 text-sm font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                  {i + 1}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{step.title}</h3>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
            Everything you need
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Powered by AI to make your meetings more productive.
          </p>
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.title} className="card text-left">
                <div className="mb-3 text-2xl">{feature.icon}</div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">{feature.title}</h3>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-gray-200 bg-indigo-600 px-6 py-20 text-center dark:border-indigo-800 dark:bg-indigo-950">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-white">
            Ready to transform your meetings?
          </h2>
          <p className="mt-4 text-lg text-indigo-100">
            Join BriefMate today and never take meeting notes again.
          </p>
          <div className="mt-10">
            <Link
              to="/auth/signup"
              className="inline-flex items-center justify-center rounded-lg bg-white px-8 py-3 text-base font-semibold text-indigo-600 shadow-sm hover:bg-indigo-50 transition-colors"
            >
              Get started free
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 px-6 py-8 text-center text-sm text-gray-400 dark:border-gray-800 dark:text-gray-600">
        <p>&copy; {new Date().getFullYear()} BriefMate. All rights reserved.</p>
      </footer>
    </div>
  );
}

const steps = [
  {
    title: "Connect your Zoom",
    description: "Link your Zoom account and grant recording permissions — takes 30 seconds.",
  },
  {
    title: "AI processes the recording",
    description: "Our AI transcribes, summarizes, and extracts action items from your meeting.",
  },
  {
    title: "Get your summary",
    description: "Receive a clean summary with key decisions, tasks, and follow-ups — instantly.",
  },
];

const features = [
  {
    icon: "📝",
    title: "Auto Transcripts",
    description: "Full transcripts of every meeting with speaker identification.",
  },
  {
    icon: "🤖",
    title: "AI Summaries",
    description: "Concise summaries highlighting key decisions and action items.",
  },
  {
    icon: "✅",
    title: "Action Items",
    description: "Extracted tasks and owners, ready to integrate with your workflow.",
  },
  {
    icon: "🔍",
    title: "Smart Search",
    description: "Search across all your meetings to find past decisions instantly.",
  },
  {
    icon: "📤",
    title: "Share & Export",
    description: "Share summaries with your team or export to Notion, Slack, and more.",
  },
  {
    icon: "🔒",
    title: "Enterprise Security",
    description: "SOC 2 compliant with end-to-end encryption for your meeting data.",
  },
];
=======
export const Route = createFileRoute("/")({ component: LandingPage });
function LandingPage() {
  return <div className="flex min-h-dvh flex-col">
    <header className="border-b border-gray-200 dark:border-gray-800">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <span className="text-xl font-bold text-indigo-600 dark:text-indigo-400">BriefMate</span>
        <nav className="flex items-center gap-4">
          <Link to="/auth/login" className="text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100">Log in</Link>
          <Link to="/auth/signup" className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500">Get started</Link>
        </nav>
      </div>
    </header>
    <section className="flex-1">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700"><span className="h-2 w-2 rounded-full bg-indigo-500" />Never miss a detail from your Zoom calls</div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl dark:text-gray-100">Your Zoom meetings, <span className="text-indigo-600 dark:text-indigo-400">summarized by AI</span></h1>
          <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-400">Record your Zoom meetings and get instant AI-powered summaries, transcripts, action items, and key decisions.</p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Link to="/auth/signup" className="btn-primary text-base px-6 py-3">Start for free</Link>
            <a href="#how-it-works" className="btn-secondary text-base px-6 py-3">How it works</a>
          </div>
        </div>
      </div>
    </section>
    <section id="how-it-works" className="border-t border-gray-200 bg-gray-50 py-20 dark:border-gray-800">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100">How it works</h2>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">Three simple steps to never take meeting notes again.</p>
        <div className="mt-16 grid gap-8 sm:grid-cols-3">
          {[{n:1,t:"Connect your Zoom",d:"Link your Zoom account — takes 30 seconds."},{n:2,t:"AI processes the recording",d:"Our AI transcribes, summarizes, and extracts action items."},{n:3,t:"Get your summary",d:"Receive a clean summary with key decisions and tasks."}].map(s => <div key={s.n} className="card text-left"><div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 text-sm font-bold text-indigo-700">{s.n}</div><h3 className="text-lg font-semibold text-gray-900">{s.t}</h3><p className="mt-2 text-sm text-gray-600">{s.d}</p></div>)}
        </div>
      </div>
    </section>
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100">Everything you need</h2>
        <p className="mt-4 text-lg text-gray-600">Powered by AI to make your meetings more productive.</p>
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[{i:"📝",t:"Auto Transcripts",d:"Full transcripts with speaker identification."},{i:"🤖",t:"AI Summaries",d:"Concise summaries highlighting key decisions."},{i:"✅",t:"Action Items",d:"Extracted tasks and owners for your workflow."},{i:"🔍",t:"Smart Search",d:"Search across all your meetings."},{i:"📤",t:"Share & Export",d:"Export to Notion, Slack, and more."},{i:"🔒",t:"Enterprise Security",d:"SOC 2 compliant with end-to-end encryption."}].map(f => <div key={f.t} className="card text-left"><div className="mb-3 text-2xl">{f.i}</div><h3 className="font-semibold text-gray-900">{f.t}</h3><p className="mt-1 text-sm text-gray-600">{f.d}</p></div>)}
        </div>
      </div>
    </section>
    <section className="border-t border-gray-200 bg-indigo-600 px-6 py-20 text-center">
      <div className="mx-auto max-w-2xl"><h2 className="text-3xl font-bold tracking-tight text-white">Ready to transform your meetings?</h2><p className="mt-4 text-lg text-indigo-100">Join BriefMate today and never take meeting notes again.</p><div className="mt-10"><Link to="/auth/signup" className="inline-flex items-center justify-center rounded-lg bg-white px-8 py-3 text-base font-semibold text-indigo-600 shadow-sm hover:bg-indigo-50">Get started free</Link></div></div>
    </section>
    <footer className="border-t border-gray-200 px-6 py-8 text-center text-sm text-gray-400"><p>&copy; {new Date().getFullYear()} BriefMate. All rights reserved.</p></footer>
  </div>;
}
>>>>>>> origin/feat/frontend-scaffold
