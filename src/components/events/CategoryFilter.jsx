import { EVENT_CATEGORIES } from '../../data/eventCategories.js';
import './CategoryFilter.css';

const OPTIONS = [{ id: 'all', label: 'All events' }, ...EVENT_CATEGORIES];

export function CategoryFilter({ active, counts, onChange }) {
  return (
    <div className="category-filter">
      <p className="category-filter__label" id="category-filter-label">
        Filter by department
      </p>
      <div className="category-filter__group" role="group" aria-labelledby="category-filter-label">
        {OPTIONS.map((option) => (
          <button
            key={option.id}
            type="button"
            className="category-filter__button"
            aria-pressed={active === option.id}
            onClick={() => onChange(option.id)}
          >
            {option.label}
            {counts?.[option.id] !== undefined ? (
              <span className="category-filter__count" aria-hidden="true">
                {counts[option.id]}
              </span>
            ) : null}
          </button>
        ))}
      </div>
    </div>
  );
}
