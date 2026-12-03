import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { getDailySilhouette } from "@/server/silhouette";
import { Header } from "@/components/Header";
import { Silhouette } from "@/components/Silhouette";
import { GuessInput } from "@/components/GuessInput";
import { GuessList } from "@/components/GuessList";
import { ResultModal } from "@/components/ResultModal";
import { Countdown } from "@/components/Countdown";
import { useGameState } from "@/hooks/useGameState";

import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/")({
  head: () => pageHead(
    "/",
    "Geodle, the daily country silhouette game",
    "Guess the country from its outline in six tries. After each wrong guess, the distance and arrow tell you how far to look and in which direction.",
  ),
  loader: () => getDailySilhouette(),
  component: GamePage,
});

function GamePage() {
  const { silhouette, puzzleNumber } = Route.useLoaderData();
  const game = useGameState(puzzleNumber);
  const [modalOpen, setModalOpen] = useState(false);

  const handleGuess = async (code: string) => {
    const response = await game.guess(code);
    if (!response) return;
    if (response.correct || game.guesses.length + 1 >= 6) {
      setTimeout(() => setModalOpen(true), 600);
    }
  };

  const gameOver = game.status !== "playing";

  return (
    <div className="min-h-dvh flex flex-col">
      <Header />
      <main className="flex-1 flex flex-col items-center gap-6 px-4 py-8 max-w-lg mx-auto w-full">
        <h1 className="sr-only">Geodle daily country silhouette game</h1>
        <Silhouette svg={silhouette.svg} />
        <div
          data-game-area=""
          className="w-full space-y-6"
          ref={(el) => {
            if (el) document.getElementById("geodle-hydration")?.remove();
          }}
        >
          <GuessInput
            onSubmit={handleGuess}
            disabled={gameOver}
            disabledPlaceholder={game.status === "won" ? "Correct" : "Game over"}
          />
          <GuessList guesses={game.guesses} maxGuesses={6} />
          {gameOver && !modalOpen && (
            <div className="flex flex-col items-center gap-2">
              <button
                onClick={() => setModalOpen(true)}
                className="text-accent hover:text-accent-hover font-medium underline underline-offset-2 transition-colors"
              >
                View results
              </button>
              <Countdown />
            </div>
          )}
        </div>
      </main>
      <ResultModal
        open={modalOpen}
        won={game.status === "won"}
        answerName={game.answer_name}
        guesses={game.guesses}
        puzzleNumber={puzzleNumber}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
