import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'

function App() {
  const [items, setItems] = useState([])
  const [item, setItem] = useState("")
  const [date, setDate] = useState("")
  const [editId, setEditId] = useState(null)

  const handleChange = (e) => setItem(e.target.value)
  const handleDateChange = (e) => setDate(e.target.value)

  const addItem = () => {
    if (!item) return

    setItems([
      ...items,
      {
        id: crypto.randomUUID(),
        itemName: item,
        taskDate: date,
        isChecked: false
      }
    ])

    setItem("")
    setDate("")
  }

  const toggleData = (taskId) => {
    setItems(
      items.map(todo =>
        todo.id === taskId
          ? { ...todo, isChecked: !todo.isChecked }
          : todo
      )
    )
  }

  const handleRemove = (id) => {
    setItems(items.filter(x => x.id !== id))
  }

  const startEdit = (myitem) => {
    setEditId(myitem.id)
    setItem(myitem.itemName)
    setDate(myitem.taskDate)
  }

  const updateTodo = () => {
    setItems(
      items.map(todo =>
        todo.id === editId
          ? { ...todo, itemName: item, taskDate: date }
          : todo
      )
    )
    setEditId(null)
    setItem("")
    setDate("")
  }

  return (
    <div className="modern-bg min-vh-100 d-flex align-items-center">
      <div className="container">
        <div className="glass-card p-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 className="fw-bold title m-0">My Tasks</h2>
            <span className="badge bg-light text-dark px-3 py-2">
              {items.length} Tasks
            </span>
          </div>

          <div className="row g-2 mb-4">
            <div className="col-md-5">
              <input
                type="text"
                className="form-control input-modern"
                value={item}
                onChange={handleChange}
                placeholder="Add a new task"
              />
            </div>

            <div className="col-md-4">
              <input
                type="date"
                className="form-control input-modern"
                value={date}
                onChange={handleDateChange}
              />
            </div>

            <div className="col-md-3 d-grid">
              {editId ? (
                <button className="btn btn-warning btn-modern" onClick={updateTodo}>
                  Update
                </button>
              ) : (
                <button className="btn btn-primary btn-modern" onClick={addItem}>
                  Add
                </button>
              )}
            </div>
          </div>

          <ul className="list-unstyled">
            {items.map((myitem, index) => (
              <li key={myitem.id} className="task-row mb-3">
                <div className="d-flex align-items-center justify-content-between">
                  <div className="d-flex align-items-center gap-3">
                    <span className="task-index">{index + 1}</span>

                    <input
                      type="checkbox"
                      className="form-check-input"
                      onChange={() => toggleData(myitem.id)}
                      checked={myitem.isChecked}
                    />

                    <div>
                      <div className={myitem.isChecked ? "done" : ""}>
                        {myitem.itemName}
                      </div>
                      {myitem.taskDate && (
                        <small className="text-muted">{myitem.taskDate}</small>
                      )}
                    </div>
                  </div>

                  <div className="d-flex gap-2">
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleRemove(myitem.id)}>
                      ✕
                    </button>
                    <button className="btn btn-sm btn-outline-dark" onClick={() => startEdit(myitem)}>
                      ✎
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <style>{`
        .modern-bg {
          background: linear-gradient(135deg, #667eea, #764ba2);
        }

        .glass-card {
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(15px);
          border-radius: 20px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.2);
        }

        .title {
          color: white;
        }

        .input-modern {
          border-radius: 12px;
          border: none;
        }

        .btn-modern {
          border-radius: 12px;
          font-weight: 600;
        }

        .task-row {
          background: rgba(255,255,255,0.2);
          padding: 12px;
          border-radius: 12px;
          color: white;
          transition: 0.3s;
        }

        .task-row:hover {
          transform: translateY(-2px);
        }

        .task-index {
          font-weight: bold;
        }

        .done {
          text-decoration: line-through;
          opacity: 0.6;
        }
      `}</style>
    </div>
  )
}

export default App
