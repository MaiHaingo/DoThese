import { useState } from 'react'
import styles from './TaskForm.module.css'

const TaskForm = ({ onAddTask }) => {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [touched, setTouched] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    const hasTitle = title.trim().length > 0

    if (!hasTitle) {
      setTouched(true)
      return
    }

    onAddTask(title, description)
    setTitle('')
    setDescription('')
    setTouched(false)
  }

  const isTitleInvalid = touched && title.trim().length === 0

  return (
    <section className={styles.wrapper} aria-labelledby="task-form-heading">
      <div className={styles.formShell}>
        <div className={styles.formHeader}>
          <h2 id="task-form-heading">Add a task</h2>
          <p>Capture what needs your attention next.</p>
        </div>
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.fieldGroup}>
            <label htmlFor="task-title">Title</label>
            <input
              id="task-title"
              name="title"
              type="text"
              placeholder="e.g. Ship project retrospective"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              onBlur={() => setTouched(true)}
              aria-invalid={isTitleInvalid}
              aria-describedby={isTitleInvalid ? 'task-title-error' : undefined}
              required
            />
            {isTitleInvalid ? (
              <p id="task-title-error" className={styles.errorMessage} role="alert">
                A title helps you remember what to do.
              </p>
            ) : null}
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="task-description">
              Description <span className={styles.optional}>(optional)</span>
            </label>
            <textarea
              id="task-description"
              name="description"
              placeholder="Add more context, resources, or notes"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              rows={3}
            />
          </div>

          <div className={styles.actions}>
            <button type="submit" className={styles.submitButton} disabled={!title.trim()}>
              Add task
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

export default TaskForm
