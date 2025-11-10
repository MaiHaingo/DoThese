import styles from './FilterControls.module.css'

const FilterControls = ({ activeFilter, onFilterChange, filters }) => {
  const filterOptions = [
    { label: 'All', value: filters.all },
    { label: 'Active', value: filters.active },
    { label: 'Completed', value: filters.completed },
  ]

  return (
    <nav className={styles.nav} aria-label="Task filters">
      <ul className={styles.list}>
        {filterOptions.map((filterOption) => {
          const isActive = activeFilter === filterOption.value

          return (
            <li key={filterOption.value}>
              <button
                type="button"
                className={isActive ? styles.activeButton : styles.button}
                onClick={() => onFilterChange(filterOption.value)}
                aria-pressed={isActive}
              >
                {filterOption.label}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export default FilterControls
