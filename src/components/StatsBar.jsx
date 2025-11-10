import styles from './StatsBar.module.css'

const StatsBar = ({ stats }) => {
  const { total, completed, active } = stats

  return (
    <section className={styles.container} aria-label="Task statistics">
      <article className={styles.stat}>
        <p className={styles.label}>Total</p>
        <p className={styles.value}>{total}</p>
      </article>
      <article className={styles.stat}>
        <p className={styles.label}>Active</p>
        <p className={styles.value}>{active}</p>
      </article>
      <article className={styles.stat}>
        <p className={styles.label}>Completed</p>
        <p className={styles.value}>{completed}</p>
      </article>
    </section>
  )
}

export default StatsBar
