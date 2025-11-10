import { useEffect, useMemo, useState } from 'react'
import FilterControls from './components/FilterControls.jsx'
import StatsBar from './components/StatsBar.jsx'
import TaskForm from './components/TaskForm.jsx'
import TaskList from './components/TaskList.jsx'
import styles from './App.module.css'

const STORAGE_KEY = 'do-these.tasks'

const FILTERS = {
  all: 'all',
  active: 'active',
  completed: 'completed',
}

const loadTasks = () => {
  if (typeof window === 'undefined') {
    return []
  }

  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (!stored) {
    return []
  }

  try {
    const parsed = JSON.parse(stored)
    if (!Array.isArray(parsed)) {
      return []
    }
    const validTasks = parsed.filter(
      (task) =>
        typeof task?.id === 'string' &&
        typeof task?.title === 'string' &&
        typeof task?.description === 'string' &&
        typeof task?.completed === 'boolean',
    )
    return validTasks.sort((a, b) => {
      if (a.completed === b.completed) return 0
      return a.completed ? 1 : -1
    })
  } catch (error) {
    console.error('Failed to parse stored tasks', error)
    return []
  }
}

const App = () => {
  const [tasks, setTasks] = useState(loadTasks)
  const [filter, setFilter] = useState(FILTERS.all)

  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const filteredTasks = useMemo(() => {
    if (filter === FILTERS.active) {
      return tasks.filter((task) => !task.completed)
    }
    if (filter === FILTERS.completed) {
      return tasks.filter((task) => task.completed)
    }
    return tasks
  }, [filter, tasks])

  const stats = useMemo(() => {
    const total = tasks.length
    const completed = tasks.filter((task) => task.completed).length
    const active = total - completed
    return { total, completed, active }
  }, [tasks])

  const handleAddTask = (title, description) => {
    const trimmedTitle = title.trim()
    const trimmedDescription = description.trim()

    if (!trimmedTitle) {
      return
    }

    setTasks((current) => [
      {
        id:
          typeof crypto !== 'undefined' && crypto.randomUUID
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        title: trimmedTitle,
        description: trimmedDescription,
        completed: false,
        createdAt: new Date().toISOString(),
      },
      ...current,
    ])
  }

  const handleToggleTask = (id) => {
    setTasks((current) => {
      const taskIndex = current.findIndex((task) => task.id === id)
      if (taskIndex === -1) return current

      const task = current[taskIndex]
      const newCompletedState = !task.completed
      const updatedTask = { ...task, completed: newCompletedState }

      const activeTasks = current.filter((t) => !t.completed && t.id !== id)
      const completedTasks = current.filter((t) => t.completed && t.id !== id)

      if (newCompletedState) {
        return [...activeTasks, ...completedTasks, updatedTask]
      } else {
        return [updatedTask, ...activeTasks, ...completedTasks]
      }
    })
  }

  const handleDeleteTask = (id) => {
    setTasks((current) => current.filter((task) => task.id !== id))
  }

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>Personal Task Manager</p>
          <h1 className={styles.title}>Do these</h1>
        </div>
        <p className={styles.subtitle}>
          Keep track of everything you intend to do today. Add tasks, mark them
          complete, and stay focused.
        </p>
      </header>

      <main className={styles.main}>
        <TaskForm onAddTask={handleAddTask} />

        <section className={styles.controls} aria-label="Task filters and statistics">
          <FilterControls
            activeFilter={filter}
            onFilterChange={setFilter}
            filters={FILTERS}
          />
          <StatsBar stats={stats} />
        </section>

        <TaskList
          tasks={filteredTasks}
          onToggleTask={handleToggleTask}
          onDeleteTask={handleDeleteTask}
          emptyStateFilter={filter}
        />
      </main>
    </div>
  )
}

export default App
