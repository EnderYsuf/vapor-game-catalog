export interface Game {
  id: number;
  title: string;
  genre: "RPG" | "Action" | "Racing" | "Strategy";
  rating: number;
  releaseYear: number;
  emoji?: string;
  description?: string;
  tags: string[];
}
