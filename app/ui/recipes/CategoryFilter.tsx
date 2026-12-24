import type { RecipeCategory } from "@/app/lib/recipes/types";

export type CategoryChoice = RecipeCategory | "all";

const CHOICES: CategoryChoice[] = ["all", "breakfast", "dessert", "drinks", "snacks", "high protein"];

type CategoryFilterProps = {
  selected: CategoryChoice;
  counts: Record<CategoryChoice, number>;
  onSelect: (choice: CategoryChoice) => void;
};

export function CategoryFilter({ selected, counts, onSelect }: CategoryFilterProps) {
  return (
    <div role="group" aria-label="Filter recipes" className="flex flex-wrap gap-2">
      {CHOICES.map((choice) => (
        <button
          key={choice}
          type="button"
          aria-pressed={choice === selected}
          disabled={counts[choice] === 0}
          onClick={() => onSelect(choice)}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-sheet px-4 font-medium transition-[background-color,color,transform] duration-200 ease-settle hover:bg-petal active:scale-[0.96] disabled:pointer-events-none disabled:bg-transparent disabled:text-blueberry-soft disabled:line-through aria-pressed:bg-mint aria-pressed:ring-[1.5px] aria-pressed:ring-blueberry aria-pressed:ring-inset"
        >
          {choice}
          <span className="text-sm opacity-75">{counts[choice]}</span>
        </button>
      ))}
    </div>
  );
}
