import { useEffect, useState } from "react"

type Task = {
  id: number
  text: string
  completed: boolean
}

function App() {

  const [text, setText] = useState<string>("")
  const [tasks, setTasks] = useState<Task[]>([])
  const [editId, setEditId] = useState<number | null>(null)

  useEffect(() => {
    const saved = localStorage.getItem("tasks")
    if (saved) {
      setTasks(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks])

  const addTask = () => {
    if (text.trim() === "") return

    if (editId !== null) {
      setTasks(tasks.map(task =>
        task.id === editId ? { ...task, text } : task
      ))
      setEditId(null)
    } else {
      const newTask: Task = {
        id: Date.now(),
        text,
        completed: false
      }
      setTasks([...tasks, newTask])
    }

    setText("")
  }

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const toggleComplete = (id: number) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const editTask = (task: Task) => {
    setText(task.text)
    setEditId(task.id)
  }

  const clearCompleted = () => {
    setTasks(tasks.filter(task => !task.completed))
  }

  return (
  <div className="app">
    <div className="todo-container">
      <h1>Todo App</h1>

      <div className="input-group">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter task..."
        />
        <button onClick={addTask}>
          {editId !== null ? "Update" : "Add"}
        </button>
      </div>

      <h3>Total Tasks: {tasks.length}</h3>

      <div className="task-list">
        {tasks.map(task => (
          <div key={task.id} className="task">
            <span
              className={task.completed ? "completed" : ""}
            >
              {task.text}
            </span>

            <div className="actions">
              <button onClick={() => toggleComplete(task.id)}>
                {task.completed ? "Undo" : "Complete"}
              </button>

              <button onClick={() => editTask(task)}>
                Edit
              </button>

              <button onClick={() => deleteTask(task.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <button className="clear-btn" onClick={clearCompleted}>
        Clear Completed
      </button>
    </div>
  </div>
)
}

export default App  