import type { Game } from "@/types/game";
import GameCard from "./GameCard";

interface GameListProps {
  games: Game[];
  wishlistIds: number[];
  onlyWishlist: boolean;
  onToggleWishlist: (id: number) => void;
  onSelectGame: (game: Game) => void;
  onResetFilters: () => void;
}

export default function GameList({
  games,
  wishlistIds,
  onlyWishlist,
  onToggleWishlist,
  onSelectGame,
  onResetFilters,
}: GameListProps) {
  if (games.length === 0) {
    return (
      <div className="vapor-surface rounded-lg px-5 py-14 text-center">
        <p className="text-base font-semibold text-slate-200">
          {onlyWishlist && wishlistIds.length === 0
            ? "Your wishlist is currently empty."
            : "No games match your current search or genre filters."}
        </p>
        <p className="mt-1 text-sm text-slate-400">
          {onlyWishlist && wishlistIds.length === 0
            ? "Click + Wishlist on any game card to save titles for later."
            : "Try clearing your search term or switching back to all genres."}
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-4 rounded-md border border-slate-700 bg-slate-950 px-4 py-2 text-sm font-semibold text-sky-400 transition-colors hover:border-sky-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
        >
          Show All Games
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-2">
      {games.map((game) => (
        <GameCard
          key={game.id}
          game={game}
          isWishlisted={wishlistIds.includes(game.id)}
          onToggleWishlist={() => onToggleWishlist(game.id)}
          onSelect={() => onSelectGame(game)}
        />
      ))}
    </div>
  );
}
