import TaskItem from './TaskItem.jsx'
import styles from './TaskList.module.css'

const emptyMessages = {
  all: {
    title: 'No tasks yet',
    description: 'Add your first task to start organizing your work.',
  },
  active: {
    title: 'All caught up',
    description: 'No active tasks right now. Enjoy the pause!',
  },
  completed: {
    title: 'Nothing completed yet',
    description: 'Check tasks off when you complete them to see them here.',
  },
}

const TaskList = ({ tasks, onToggleTask, onDeleteTask, emptyStateFilter }) => {
  if (tasks.length === 0) {
    const message = emptyMessages[emptyStateFilter]

    return (
      <section className={styles.emptyState} aria-live="polite">
        <div className={styles.emptyCard}>
          <h2>{message.title}</h2>
          <p>{message.description}</p>
        </div>
      </section>
    )
  }

  return (
    <section className={styles.listSection} aria-live="polite">
      <ul className={styles.list}>
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggleTask={onToggleTask}
            onDeleteTask={onDeleteTask}
          />
        ))}
      </ul>
    </section>
  )
}

export default TaskList
