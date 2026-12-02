import { Button } from "./ui/button";

export default function FilterBar({ genres, activeGenre, onSelectGenre }) {
  const options = ["Todos", ...genres];

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((genre) => (
        <Button
          key={genre}
          size="sm"
          variant={genre === activeGenre ? "default" : "outline"}
          aria-pressed={genre === activeGenre}
          onClick={() => onSelectGenre(genre)}
        >
          {genre}
        </Button>
      ))}
    </div>
  );
}