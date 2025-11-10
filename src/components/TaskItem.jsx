import { FiTrash2 } from 'react-icons/fi'
import styles from './TaskItem.module.css'

const TaskItem = ({ task, onToggleTask, onDeleteTask }) => {
  const { id, title, description, completed, createdAt } = task
  const createdDate = createdAt ? new Date(createdAt) : new Date()
  const createdLabel = createdDate.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })

  return (
    <li className={completed ? styles.completed : styles.item}>
      <div className={styles.main}>
        <button
          type="button"
          className={styles.statusButton}
          onClick={() => onToggleTask(id)}
          aria-pressed={completed}
          aria-label={completed ? 'Mark task as incomplete' : 'Mark task as complete'}
        >
          <span
            className={completed ? `${styles.checkbox} ${styles.checked}` : styles.checkbox}
            aria-hidden
          />
        </button>
        <div className={styles.content}>
          <h3>{title}</h3>
          {description ? <p>{description}</p> : null}
          <p className={styles.meta}>Added {createdLabel}</p>
        </div>
      </div>
      <div className={styles.actions}>
        <button
          type="button"
          className={styles.deleteButton}
          onClick={() => onDeleteTask(id)}
          aria-label={`Delete task ${title}`}
        >
          <FiTrash2 aria-hidden size={18} />
        </button>
      </div>
    </li>
  )
}

export default TaskItem
