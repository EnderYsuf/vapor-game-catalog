import type { KeyboardEvent, MouseEvent } from "react";
import type { Game } from "@/types/game";

interface GameCardProps {
  game: Game;
  isWishlisted: boolean;
  onToggleWishlist: () => void;
  onSelect: () => void;
}

function getCardDescription(description?: string): string {
  const cleanText = description?.trim();
  if (!cleanText) {
    return "Description of a game";
  }

  const sentences =
    cleanText
      .match(/[^.!?]+[.!?]+(?:\s+|$)|[^.!?]+$/g)
      ?.map((sentence) => sentence.trim())
      .filter(Boolean) ?? [cleanText];

  let preview = "";
  for (const sentence of sentences) {
    preview = preview ? `${preview} ${sentence}` : sentence;
    if (preview.length >= 20) {
      break;
    }
  }

  return preview || "Description of a game";
}

export default function GameCard({
  game,
  isWishlisted,
  onToggleWishlist,
  onSelect,
}: GameCardProps) {
  function handleWishlistClick(e: MouseEvent<HTMLButtonElement>) {
    e.stopPropagation();
    onToggleWishlist();
  }

  function handleKeyDown(e: KeyboardEvent<HTMLElement>) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect();
    }
  }

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={handleKeyDown}
      aria-label={`Open details for ${game.title}`}
      className="vapor-surface vapor-card flex cursor-pointer flex-col overflow-hidden rounded-lg transition-colors hover:border-sky-400 hover:bg-slate-800/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 sm:flex-row"
    >
      <div className="vapor-capsule flex shrink-0 flex-row items-center justify-start gap-3 border-b border-slate-800 px-4 py-3 sm:w-28 sm:flex-col sm:justify-center sm:gap-2 sm:border-b-0 sm:border-r sm:px-2.5 sm:py-4">
        <span
          role="img"
          aria-label={`${game.title} icon`}
          className="text-3xl leading-none sm:text-4xl"
        >
          {game.emoji || "🎮"}
        </span>
        <span className="text-[11px] font-bold uppercase tracking-wider text-sky-400">
          {game.genre}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-2.5 p-4">
        <div className="flex items-start justify-between gap-2.5">
          <div className="min-w-0">
            <h3 className="vapor-card-title text-base font-semibold leading-snug text-slate-100 transition-colors">
              {game.title}
            </h3>
            <p className="mt-0.5 flex items-center gap-2 text-xs text-slate-400">
              <span className="font-semibold text-sky-400">
                ★ {game.rating.toFixed(1)}
              </span>
              <span>·</span>
              <span>{game.releaseYear}</span>
            </p>
          </div>

          <button
            type="button"
            aria-pressed={isWishlisted}
            onClick={handleWishlistClick}
            className={`shrink-0 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
              isWishlisted
                ? "border-sky-400 bg-sky-400 font-bold text-slate-950"
                : "border-slate-700 bg-slate-950 text-slate-300 hover:border-sky-400 hover:text-sky-400"
            }`}
          >
            {isWishlisted ? "✓ Wishlisted" : "+ Wishlist"}
          </button>
        </div>

        <p className="text-xs leading-relaxed text-slate-400 sm:text-sm">
          {getCardDescription(game.description)}
        </p>

        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {game.tags.map((tag) => (
            <span
              key={tag}
              className="rounded border border-slate-800 bg-slate-950 px-2 py-0.5 text-[11px] text-slate-400"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
