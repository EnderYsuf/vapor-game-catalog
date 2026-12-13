import type { Game } from "@/types/game";

interface GameDetailProps {
  game: Game;
  isWishlisted: boolean;
  onToggleWishlist: (id: number) => void;
  onClose: () => void;
}

export default function GameDetail({
  game,
  isWishlisted,
  onToggleWishlist,
  onClose,
}: GameDetailProps) {
  return (
    <section
      aria-label={`Details for ${game.title}`}
      className="vapor-surface relative mb-8 overflow-hidden rounded-lg border-sky-400"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close game details"
        className="absolute right-3.5 top-3.5 inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-700 bg-slate-950 text-sm text-slate-400 transition-colors hover:border-rose-500 hover:text-rose-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
      >
        ✕
      </button>

      <div className="grid grid-cols-1 md:grid-cols-[190px_1fr]">
        <div className="vapor-capsule flex flex-col items-center justify-center gap-2.5 border-b border-slate-800 p-6 md:border-b-0 md:border-r">
          <span
            role="img"
            aria-label={`${game.title} logo`}
            className="text-5xl leading-none"
          >
            {game.emoji || "🎮"}
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
            {game.genre}
          </span>
        </div>

        <div className="flex flex-col justify-between gap-4 p-5 pr-12 sm:p-6 sm:pr-14">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-slate-100 sm:text-2xl">
                {game.title}
              </h2>
              <p className="mt-0.5 text-sm text-slate-400">
                <span className="font-semibold text-sky-400">
                  ★ {game.rating.toFixed(1)}
                </span>{" "}
                · Released {game.releaseYear}
              </p>
            </div>

            <button
              type="button"
              aria-pressed={isWishlisted}
              onClick={() => onToggleWishlist(game.id)}
              className={`rounded-md border px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                isWishlisted
                  ? "border-sky-400 bg-sky-400 font-bold text-slate-950"
                  : "border-slate-700 bg-slate-950 text-slate-100 hover:border-sky-400 hover:text-sky-400"
              }`}
            >
              {isWishlisted ? "✓ Wishlisted" : "+ Wishlist"}
            </button>
          </div>

          <p className="text-sm leading-relaxed text-slate-300">
            {game.description?.trim() || "Description of a game"}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {game.tags.map((tag) => (
              <span
                key={tag}
                className="rounded border border-slate-800 bg-slate-950 px-2.5 py-1 text-xs text-slate-400"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
