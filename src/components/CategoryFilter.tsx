import type { Category } from '../data/destinations';

export type CategoryChoice = 'All' | Category;

const CATEGORY_CHOICES: readonly CategoryChoice[] = ['All', 'City', 'Coast', 'History', 'Mountains'];

interface CategoryFilterProps {
  chosen: CategoryChoice;
  onChoose: (choice: CategoryChoice) => void;
}

export default function CategoryFilter({ chosen, onChoose }: CategoryFilterProps) {
  return (
    <div className="filter" role="group" aria-label="Filter by category">
      {CATEGORY_CHOICES.map((choice) => (
        <button
          key={choice}
          type="button"
          className={`button filter__option${choice === chosen ? ' filter__option--chosen' : ''}`}
          aria-pressed={choice === chosen}
          onClick={() => onChoose(choice)}
        >
          {choice}
        </button>
      ))}
    </div>
  );
}
