import { RESET_HOUR_UTC } from "@/lib/puzzle";
import { pageHead } from "@/lib/page-head";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/Header";

export const Route = createFileRoute("/help")({
  head: () => pageHead(
    "/help",
    "How to play Geodle",
    "You get six guesses in the daily puzzle and three per country in Lives mode. See how to read the distance, the arrow, and the squares in your result.",
  ),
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
              You have six guesses to name the country by its outline. Type a name
              and select a country from the list. Everyone gets the same new{" "}
              <Link to="/" className="underline underline-offset-2">daily puzzle</Link> at {RESET_HOUR_UTC}:00 UTC.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-ink">What do the distance and arrow mean?</h2>
            <p className="text-ink-muted text-pretty">
              The distance tells you how far apart the centers of the two countries are.
              The arrow points from your guess toward the answer. In this example,
              the answer is Morocco.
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
                Spain is closer. The answer is 1,247 km to the south.
              </p>
              <div className="sketch-border flex items-center justify-between px-4 py-3 border border-correct/30 bg-correct-light">
                <span className="text-ink font-medium">Morocco</span>
                <span className="text-correct font-semibold">Correct</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-ink">What do the colored squares mean?</h2>
            <p className="text-ink-muted text-pretty">
              Each square shows how close one guess was. Read them from left to right,
              starting with your first guess.
            </p>
            <div className="space-y-1 text-sm text-ink-muted">
              <p><span className="inline-block w-6">🟩</span> Correct</p>
              <p><span className="inline-block w-6">🟨</span> 1,000 km or less</p>
              <p><span className="inline-block w-6">🟧</span> 1,001 to 3,000 km</p>
              <p><span className="inline-block w-6">🟥</span> Over 3,000 km</p>
            </div>
          </div>
          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-ink">How does Lives mode work?</h2>
            <p className="text-ink-muted text-pretty">
              In <Link to="/lives" className="underline underline-offset-2">Lives mode</Link>,
              you choose the difficulty and start with 3, 5, or 10 lives.
              You have three guesses per country. A correct guess earns one point.
              Three wrong guesses cost one life. The game ends when you lose your last life.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
