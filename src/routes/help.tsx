import { RESET_HOUR_UTC } from "@/lib/puzzle";
import { pageHead } from "@/lib/page-head";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/Header";

export const Route = createFileRoute("/help")({
  head: () => pageHead("/help", "How to Play Geodle – Rules and Hints", "Learn how to read distance and direction hints, what the colored squares mean, when the daily puzzle resets, and how Lives Mode works."),
  component: HelpPage,
});

function HelpPage() {
  return (
    <div className="min-h-dvh flex flex-col">
      <Header />
      <main className="flex-1 flex flex-col items-center px-4 py-8 max-w-lg mx-auto w-full">
        <div className="space-y-8">
          <div>
            <h1 className="text-2xl font-bold text-ink text-balance">
              How to play Geodle
            </h1>
            <p className="mt-2 text-ink-muted leading-relaxed text-pretty">
              Geodle is a daily geography game. Look at the country’s outline,
              type a country name, and select your guess. You have six tries.
              Everyone gets the same <Link to="/" className="underline underline-offset-2">daily puzzle</Link>,
              which changes at {RESET_HOUR_UTC}:00 UTC.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-ink">What do the distance and arrow mean?</h2>
            <p className="text-ink-muted text-pretty">
              The distance is measured between the centers of your guess and the
              mystery country. The arrow points from your guess toward the answer.
              Here’s an example with Morocco:
            </p>
            <div className="space-y-1 text-sm">
              <div className="sketch-border flex items-center justify-between px-4 py-3 border border-border bg-surface/60">
                <span className="text-ink font-medium">Brazil</span>
                <span className="flex items-center gap-3">
                  <span className="text-ink-muted font-mono tabular-nums">6,547 km</span>
                  <span className="text-lg">↗️</span>
                </span>
              </div>
              <p className="text-ink-muted text-pretty px-1 py-1">
                The answer is 6,547 km northeast of Brazil.
              </p>
              <div className="sketch-border flex items-center justify-between px-4 py-3 border border-border bg-surface/60">
                <span className="text-ink font-medium">Spain</span>
                <span className="flex items-center gap-3">
                  <span className="text-ink-muted font-mono tabular-nums">1,247 km</span>
                  <span className="text-lg">⬇️</span>
                </span>
              </div>
              <p className="text-ink-muted text-pretty px-1 py-1">
                Getting warmer, the answer is 1,247 km south of Spain.
              </p>
              <div className="sketch-border flex items-center justify-between px-4 py-3 border border-correct/30 bg-correct-light">
                <span className="text-ink font-medium">Morocco</span>
                <span className="text-correct font-semibold">Correct!</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-ink">What do the colored squares mean?</h2>
            <p className="text-ink-muted text-pretty">
              When you share your result, each square represents one guess,
              in the order you made it.
            </p>
            <div className="space-y-1 text-sm text-ink-muted">
              <p><span className="inline-block w-6">🟩</span> Correct</p>
              <p><span className="inline-block w-6">🟨</span> 1,000 km or less</p>
              <p><span className="inline-block w-6">🟧</span> 1,001–3,000 km</p>
              <p><span className="inline-block w-6">🟥</span> Over 3,000 km</p>
            </div>
          </div>
          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-ink">How does Lives Mode work?</h2>
            <p className="text-ink-muted text-pretty">
              In <Link to="/lives" className="underline underline-offset-2">Lives Mode</Link>,
              choose a difficulty and start with 3, 5, or 10 lives. Identify a
              country in three guesses to score a point. Miss all three and you
              lose one life. Keep playing until you run out of lives.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
