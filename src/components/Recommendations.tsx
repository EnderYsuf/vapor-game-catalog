import type { Game } from "@/types/game";

interface RecommendationsProps {
  games: Game[];
  selectedGame: Game | null;
  onSelectGame: (game: Game) => void;
}

export default function Recommendations({
  games,
  selectedGame,
  onSelectGame,
}: RecommendationsProps) {
  const recommended = [...games]
    .filter((game) => game.id !== selectedGame?.id)
    .sort((a, b) => {
      if (selectedGame) {
        const aSameGenre = a.genre === selectedGame.genre ? 1 : 0;
        const bSameGenre = b.genre === selectedGame.genre ? 1 : 0;
        if (bSameGenre !== aSameGenre) return bSameGenre - aSameGenre;
      }
      return b.rating - a.rating;
    })
    .slice(0, 3);

  if (recommended.length === 0) return null;

  return (
    <section
      aria-labelledby="recommendations-heading"
      className="mt-10 border-t border-slate-800 pt-7"
    >
      <div className="mb-4 flex items-baseline justify-between gap-2">
        <h2
          id="recommendations-heading"
          className="text-lg font-bold text-slate-100"
        >
          {selectedGame
            ? `More Like ${selectedGame.title}`
            : "Recommended Picks"}
        </h2>
        <span className="text-xs text-slate-400">
          {selectedGame ? `${selectedGame.genre} & Top Rated` : "Highest Rated"}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {recommended.map((game) => (
          <button
            key={game.id}
            type="button"
            onClick={() => onSelectGame(game)}
            className="vapor-surface flex items-center gap-3 rounded-lg p-3.5 text-left transition-colors hover:border-sky-400 hover:bg-slate-800/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
          >
            <span
              aria-hidden="true"
              className="vapor-capsule flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-slate-800 text-2xl"
            >
              {game.emoji || "🎮"}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-100">
                {game.title}
              </p>
              <p className="text-xs text-slate-400">
                {game.genre} ·{" "}
                <span className="font-semibold text-sky-400">
                  ★ {game.rating.toFixed(1)}
                </span>
              </p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
