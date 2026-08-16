import Link from "next/link";
import { LinkButton } from "@/components/ui/button";
import { getCurrentUser } from "@/lib/auth";

const STEPS = [
  {
    title: "Tell us about your transaction",
    body: "Start a purchase, sale, refinance, or title transfer in a couple of minutes, right from your browser.",
  },
  {
    title: "Get matched with a lawyer",
    body: "A real estate lawyer opens your file and lays out a step-by-step checklist tailored to your transaction.",
  },
  {
    title: "Upload and e-sign online",
    body: "Send documents and identification securely, sign what needs signing, and message your lawyer anytime.",
  },
  {
    title: "Track everything to closing",
    body: "Watch your checklist update in real time, right up to closing day.",
  },
];

export default async function Home() {
  const user = await getCurrentUser();

  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="text-xl font-semibold text-slate-900">Closeline</span>
          <nav className="flex items-center gap-3">
            {user ? (
              <LinkButton href="/dashboard" variant="primary">
                Go to dashboard
              </LinkButton>
            ) : (
              <>
                <LinkButton href="/login" variant="ghost">
                  Log in
                </LinkButton>
                <LinkButton href="/signup" variant="primary">
                  Get started
                </LinkButton>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="bg-gradient-to-b from-blue-50 to-white">
          <div className="mx-auto max-w-6xl px-6 py-24 text-center">
            <h1 className="mx-auto max-w-3xl text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              Your real estate closing, handled online.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
              Closeline pairs you with a real estate lawyer and a guided online
              workspace, so buying, selling, refinancing, or transferring a
              property is transparent from start to closing day.
            </p>
            <div className="mt-10 flex justify-center gap-4">
              <LinkButton href="/signup" variant="primary" className="px-6 py-3 text-base">
                Start your transaction
              </LinkButton>
              <LinkButton href="/login" variant="secondary" className="px-6 py-3 text-base">
                Log in
              </LinkButton>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-center text-2xl font-semibold text-slate-900">
            How it works
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, index) => (
              <div key={step.title} className="rounded-xl border border-slate-200 bg-white p-6">
                <div className="mb-4 flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
                  {index + 1}
                </div>
                <h3 className="font-semibold text-slate-900">{step.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{step.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="text-center text-2xl font-semibold text-slate-900">
              One workspace for every kind of transaction
            </h2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { title: "Home purchase", body: "From accepted offer to keys in hand." },
                { title: "Home sale", body: "Payout statements, transfer, and closing funds." },
                { title: "Refinance", body: "New mortgage instructions and registration." },
                { title: "Title transfer", body: "Estate, gift, or ownership changes on title." },
              ].map((item) => (
                <div key={item.title} className="rounded-xl bg-white p-6 shadow-sm">
                  <h3 className="font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-8 text-sm text-slate-500">
          <p>
            Closeline is a demo application built for portfolio/learning
            purposes. It is not a law firm, does not provide real legal
            services, and is not affiliated with any real legal services
            company.
          </p>
          <p className="mt-2">
            <Link href="/login" className="underline">
              Log in
            </Link>{" "}
            ·{" "}
            <Link href="/signup" className="underline">
              Sign up
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
