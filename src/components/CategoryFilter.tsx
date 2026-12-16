import { FILTER_OPTIONS, type CategoryFilter as Filter } from '../lib/filter';

interface CategoryFilterProps {
  value: Filter;
  onChange: (filter: Filter) => void;
}

export default function CategoryFilter({ value, onChange }: CategoryFilterProps) {
  return (
    <div role="group" aria-label="Filter by category" className="filter">
      {FILTER_OPTIONS.map((option) => (
        <button
          key={option}
          type="button"
          className={option === value ? 'filter__option filter__option--chosen' : 'filter__option'}
          aria-pressed={option === value}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
