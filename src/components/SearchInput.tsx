"use client";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchInput({ value, onChange }: SearchInputProps) {
  return (
    <form
      role="search"
      onSubmit={(e) => e.preventDefault()}
      className="w-full sm:w-auto"
    >
      <label htmlFor="game-search" className="sr-only">
        Search games by title or tag
      </label>
      <input
        id="game-search"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search titles or tags..."
        className="w-full sm:w-56 rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-400 transition-colors hover:border-slate-500 focus-visible:border-sky-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
      />
    </form>
  );
}
