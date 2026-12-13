interface HeroBannerProps {
  totalGames: number;
  totalGenres: number;
  wishlistCount: number;
  onExploreTopRated: () => void;
}

export default function HeroBanner({
  totalGames,
  totalGenres,
  wishlistCount,
  onExploreTopRated,
}: HeroBannerProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="vapor-surface mb-7 rounded-lg p-5 sm:p-6"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-wider text-sky-400">
            Digital Game Library
          </p>
          <h1
            id="hero-heading"
            className="text-2xl font-bold tracking-tight text-slate-100 sm:text-3xl"
          >
            Discover, filter, and curate your next favorite game
          </h1>
          <p className="text-sm leading-relaxed text-slate-400">
            Browse curated indie and tactical titles across {totalGenres} genres,
            inspect full game overviews, and save picks to your personal wishlist.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="vapor-capsule rounded-md border border-slate-800 px-3.5 py-2 text-center">
            <p className="text-lg font-bold text-slate-100">{totalGames}</p>
            <p className="text-xs text-slate-400">Titles</p>
          </div>
          <div className="vapor-capsule rounded-md border border-slate-800 px-3.5 py-2 text-center">
            <p className="text-lg font-bold text-sky-400">{wishlistCount}</p>
            <p className="text-xs text-slate-400">Wishlisted</p>
          </div>
          <button
            type="button"
            onClick={onExploreTopRated}
            className="rounded-md bg-sky-400 px-4 py-2.5 text-sm font-bold text-slate-950 transition-colors hover:bg-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
          >
            Sort Top Rated
          </button>
        </div>
      </div>
    </section>
  );
}
