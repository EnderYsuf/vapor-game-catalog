"use client";

import { useEffect, useRef, useState } from "react";
import SearchInput from "./SearchInput";

interface NavbarProps {
  genres: string[];
  genreCounts: Record<string, number>;
  totalGames: number;
  selectedGenre: string;
  onSelectGenre: (genre: string) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  wishlistCount: number;
  onlyWishlist: boolean;
  onToggleOnlyWishlist: () => void;
  onClearWishlist: () => void;
  onResetAll: () => void;
}

export default function Navbar({
  genres,
  genreCounts,
  totalGames,
  selectedGenre,
  onSelectGenre,
  searchQuery,
  onSearchChange,
  wishlistCount,
  onlyWishlist,
  onToggleOnlyWishlist,
  onClearWishlist,
  onResetAll,
}: NavbarProps) {
  const [isDiscoverOpen, setIsDiscoverOpen] = useState(false);
  const discoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        discoverRef.current &&
        !discoverRef.current.contains(event.target as Node)
      ) {
        setIsDiscoverOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsDiscoverOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  function handleCategoryClick(genre: string) {
    onSelectGenre(genre);
    setIsDiscoverOpen(false);
  }

  return (
    <header className="vapor-surface sticky top-0 z-30 border-x-0 border-t-0">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onResetAll();
            }}
            className="inline-flex w-fit items-center gap-2 text-xl font-extrabold tracking-widest text-sky-400 transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
          >
            <span aria-hidden="true">◈</span>
            <span>VAPOR</span>
          </a>

          <nav
            aria-label="Discover categories and search"
            className="flex flex-col gap-2 sm:flex-row sm:items-center"
          >
            <div className="relative" ref={discoverRef}>
              <button
                type="button"
                aria-expanded={isDiscoverOpen}
                aria-haspopup="menu"
                onClick={() => setIsDiscoverOpen((prev) => !prev)}
                className="flex w-full items-center justify-between gap-2 rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm font-semibold text-slate-100 transition-colors hover:border-sky-400 hover:text-sky-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 sm:w-auto"
              >
                <span>
                  Discover{selectedGenre !== "all" ? `: ${selectedGenre}` : ""}
                </span>
                <span aria-hidden="true" className="text-xs">
                  ▾
                </span>
              </button>

              {isDiscoverOpen && (
                <ul
                  role="menu"
                  className="vapor-surface absolute left-0 top-full z-40 mt-1.5 w-52 rounded-lg p-1.5 shadow-xl"
                >
                  <li role="none">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleCategoryClick("all")}
                      className={`w-full rounded-md px-3 py-2 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-sky-400 ${
                        selectedGenre === "all"
                          ? "bg-sky-400 font-bold text-slate-950"
                          : "text-slate-300 hover:bg-slate-800 hover:text-white"
                      }`}
                    >
                      All Games ({totalGames})
                    </button>
                  </li>
                  {genres.map((genre) => (
                    <li key={genre} role="none">
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => handleCategoryClick(genre)}
                        className={`w-full rounded-md px-3 py-2 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-sky-400 ${
                          selectedGenre === genre
                            ? "bg-sky-400 font-bold text-slate-950"
                            : "text-slate-300 hover:bg-slate-800 hover:text-white"
                        }`}
                      >
                        {genre} ({genreCounts[genre] || 0})
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <SearchInput value={searchQuery} onChange={onSearchChange} />
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-pressed={onlyWishlist}
            onClick={onToggleOnlyWishlist}
            className={`flex-1 rounded-md border px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 sm:flex-initial ${
              onlyWishlist
                ? "border-sky-400 bg-sky-400 font-bold text-slate-950"
                : "border-slate-700 bg-slate-950 text-slate-100 hover:border-sky-400 hover:text-sky-400"
            }`}
          >
            Wishlist ({wishlistCount})
          </button>

          {wishlistCount > 0 && (
            <button
              type="button"
              onClick={onClearWishlist}
              className="rounded-md border border-slate-700 px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:border-rose-500 hover:text-rose-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400"
            >
              Clear
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
