"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroBanner from "@/components/HeroBanner";
import GameDetail from "@/components/GameDetail";
import GameList from "@/components/GameList";
import Recommendations from "@/components/Recommendations";
import { games, genres } from "@/data/games";
import type { Game } from "@/types/game";

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("all");
  const [wishlistIds, setWishlistIds] = useState<number[]>([]);
  const [onlyWishlist, setOnlyWishlist] = useState(false);
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [sortOrder, setSortOrder] = useState<"default" | "rating" | "year">(
    "default"
  );

  function handleToggleWishlist(id: number) {
    setWishlistIds((previousIds) =>
      previousIds.includes(id)
        ? previousIds.filter((wishlistId) => wishlistId !== id)
        : [...previousIds, id]
    );
  }

  function handleSelectGame(game: Game) {
    setSelectedGame(game);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleResetFilters() {
    setSelectedGenre("all");
    setOnlyWishlist(false);
    setSearchQuery("");
  }

  function handleResetAll() {
    handleResetFilters();
    setSelectedGame(null);
    setSortOrder("default");
  }

  const genreCounts = games.reduce<Record<string, number>>((acc, game) => {
    acc[game.genre] = (acc[game.genre] || 0) + 1;
    return acc;
  }, {});

  const filteredGames = games.filter((game) => {
    const matchesGenre =
      selectedGenre === "all" || game.genre === selectedGenre;
    const matchesSearch =
      game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      game.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase())
      );
    const matchesWishlist = !onlyWishlist || wishlistIds.includes(game.id);

    return matchesGenre && matchesSearch && matchesWishlist;
  });

  const sortedGames = [...filteredGames].sort((a, b) => {
    if (sortOrder === "rating") return b.rating - a.rating;
    if (sortOrder === "year") return b.releaseYear - a.releaseYear;
    return 0;
  });

  return (
    <div id="top" className="flex min-h-screen flex-col">
      <Navbar
        genres={genres}
        genreCounts={genreCounts}
        totalGames={games.length}
        selectedGenre={selectedGenre}
        onSelectGenre={setSelectedGenre}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        wishlistCount={wishlistIds.length}
        onlyWishlist={onlyWishlist}
        onToggleOnlyWishlist={() => setOnlyWishlist((prev) => !prev)}
        onClearWishlist={() => {
          setWishlistIds([]);
          setOnlyWishlist(false);
        }}
        onResetAll={handleResetAll}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-7 sm:px-6">
        <HeroBanner
          totalGames={games.length}
          totalGenres={genres.length}
          wishlistCount={wishlistIds.length}
          onExploreTopRated={() => setSortOrder("rating")}
        />

        {selectedGame && (
          <GameDetail
            game={selectedGame}
            isWishlisted={wishlistIds.includes(selectedGame.id)}
            onToggleWishlist={handleToggleWishlist}
            onClose={() => setSelectedGame(null)}
          />
        )}

        <section aria-labelledby="catalog-heading">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2
              id="catalog-heading"
              className="text-lg font-bold text-slate-100 sm:text-xl"
            >
              {onlyWishlist
                ? "Wishlist"
                : selectedGenre === "all"
                ? "All Games"
                : selectedGenre}{" "}
              <span className="font-medium text-slate-400">
                ({sortedGames.length})
              </span>
            </h2>

            <div className="flex items-center gap-2">
              <label
                htmlFor="game-sort"
                className="text-xs font-medium text-slate-400"
              >
                Sort by
              </label>
              <select
                id="game-sort"
                value={sortOrder}
                onChange={(e) =>
                  setSortOrder(e.target.value as "default" | "rating" | "year")
                }
                className="vapor-surface rounded-md px-2.5 py-1.5 text-sm text-slate-100 transition-colors hover:border-sky-400 focus-visible:border-sky-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
              >
                <option value="default">Default</option>
                <option value="rating">Top Rated</option>
                <option value="year">Newest First</option>
              </select>
            </div>
          </div>

          <GameList
            games={sortedGames}
            wishlistIds={wishlistIds}
            onlyWishlist={onlyWishlist}
            onToggleWishlist={handleToggleWishlist}
            onSelectGame={handleSelectGame}
            onResetFilters={handleResetFilters}
          />
        </section>

        <Recommendations
          games={games}
          selectedGame={selectedGame}
          onSelectGame={handleSelectGame}
        />
      </main>

      <footer className="vapor-surface mt-12 border-x-0 border-b-0">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-slate-400 sm:flex-row sm:px-6">
          <p>&copy; 2026 VAPOR Digital Game Catalogue. Learning Project.</p>
          <a
            href="https://github.com/EnderYsuf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-400 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
          >
            GitHub Repository
          </a>
        </div>
      </footer>
    </div>
  );
}
