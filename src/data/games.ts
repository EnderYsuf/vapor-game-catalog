import type { Game } from "@/types/game";

export const games: Game[] = [
  {
    id: 1,
    title: "AETHERION",
    genre: "RPG",
    rating: 5.0,
    releaseYear: 2026,
    emoji: "🌌",
    description:
      "Enter the dark. A top-down pixel RPG featuring party tactical battles, shifting shadow dimensions, and a dynamic BPM-synced soundtrack. Command a three-hero party and uncover six branching endings shaped by every encounter.",
    tags: ["Party-Based", "Indie", "Turn-Based", "Story Rich"],
  },
  {
    id: 2,
    title: "Malicecraft: Overhaul",
    genre: "Strategy",
    rating: 4.8,
    releaseYear: 2025,
    emoji: "💀",
    description:
      "Survive or perish. This extreme sandbox survival overhaul introduces punishing environmental debuffs, trapped underground structures, and relentless boss encounters. Every biome demands careful preparation, resource rationing, and fortified base engineering.",
    tags: ["Sandbox", "Hardcore", "Survival", "Modded"],
  },
  {
    id: 3,
    title: "Voxel Drift Velocity",
    genre: "Racing",
    rating: 4.7,
    releaseYear: 2026,
    emoji: "🏎️",
    description:
      "Build. Race. Win. Construct custom block-by-block vehicles from scratch and push their aerodynamics to the limit across destructible neon circuits. Compete in high-speed time trials or chaotic online multiplayer lobbies.",
    tags: ["Arcade", "Voxel", "Vehicle Builder", "Multiplayer"],
  },
  {
    id: 4,
    title: "Neon Cyber-Run",
    genre: "Action",
    rating: 4.5,
    releaseYear: 2024,
    emoji: "⚡",
    description:
      "A fast-paced synthwave platformer focused on frame-perfect precision jumping, wall-running, and laser dodging across towering megastructures. Chain momentum boosts to shatter global leaderboard times without losing your flow.",
    tags: ["Platformer", "Precision", "Synthwave", "Fast-Paced"],
  },
  {
    id: 5,
    title: "Chronos Protocol",
    genre: "Strategy",
    rating: 4.9,
    releaseYear: 2025,
    emoji: "⏳",
    description:
      "Rewind the clock. Command an elite squad in a time-manipulation tactical strategy game set across a sprawling futuristic megacity. Coordinate parallel timelines, predict enemy ambushes, and rewrite failed turns before the timeline collapses.",
    tags: ["Tactical", "Sci-Fi", "Turn-Based Strategy", "Singleplayer"],
  },
  {
    id: 6,
    title: "Shadow Blade Rising",
    genre: "Action",
    rating: 4.6,
    releaseYear: 2023,
    emoji: "🗡️",
    description:
      "High-octane hack-and-slash action centered around split-second high-frequency blade parrying and cybernetic combat upgrades. Slice through armored syndicate enforcers and towering mechanical bosses in fluid 60 FPS arenas.",
    tags: ["Cyberpunk", "Hack and Slash", "Boss Rush", "Action"],
  },
  {
    id: 7,
    title: "Sunset Psychosis",
    genre: "Action",
    rating: 4.9,
    releaseYear: 2026,
    emoji: "🎵",
    description:
      "Feel the beat. A relentless rhythm-action bullet-hell hybrid driven by high-BPM electronic soundtracks and reactive geometric hazards. Every projectile, laser sweep, and phase transition fires in lockstep with the music.",
    tags: ["Rhythm", "Bullet Hell", "Hardcore", "Great Soundtrack"],
  },
  {
    id: 8,
    title: "Apex Horizon Street",
    genre: "Racing",
    rating: 4.4,
    releaseYear: 2024,
    emoji: "🏁",
    description:
      "A modern sports car street racing simulator prioritizing crisp cornering stability, threshold braking, and fine-tuned aerodynamic upgrades. Master coastal highways and technical mountain hairpins under dynamic dusk lighting.",
    tags: ["Simulation", "Tuning", "Sports Cars", "Driving"],
  },
  {
    id: 9,
    title: "Project AEGIS: Core Protocol",
    genre: "Strategy",
    rating: 5.0,
    releaseYear: 2026,
    emoji: "🛡️",
    description:
      "Defend the grid. A cyber-defense network simulator built around high-speed packet inspection, anomaly isolation, and real-time threat mitigation. Filter massive traffic captures under pressure before zero-day intrusions breach core servers.",
    tags: ["Cybersecurity", "Simulation", "Tactical", "Tech"],
  },
  {
    id: 10,
    title: "Pixel Dungeon: Underworld",
    genre: "RPG",
    rating: 4.3,
    releaseYear: 2022,
    description:
      "A lightweight roguelike dungeon crawler featuring procedural cavern floors, turn-based exploration, and cursed artifact synergies. Descend deeper into the abyss with each run and unlock new character classes.",
    tags: ["Roguelike", "Pixel Art", "Retro", "Dungeon Crawler"],
  }
];

export const genres: string[] = Array.from(
  new Set(games.map((game) => game.genre))
);
