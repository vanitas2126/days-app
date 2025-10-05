import React, { useEffect, useState } from 'react'
import { Todo } from './TodoItem'

interface TodoFormProps {
  onSubmit: (text: string) => void
  editingId: number | null
  todos: Todo[]
  onUpdate: (id: number, newText: string) => void
  onCancel: () => void
}

const TodoForm: React.FC<TodoFormProps> = ({ onSubmit, editingId, todos, onUpdate, onCancel }) => {
  const [inputValue, setInputValue] = useState('')

  useEffect(() => {
    if (editingId) {
      const todo = todos.find((t) => t.id === editingId)
      if (todo) {
        setInputValue(todo.text)
      }
    } else {
      setInputValue('')
    }
  }, [editingId, todos])

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (editingId) {
      onUpdate(editingId, inputValue)
    } else {
      onSubmit(inputValue)
      setInputValue('')
    }
  }

  const handleCancel = () => {
    setInputValue('')
    onCancel()
  }

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Masukkan todo baru..."
          className="input input-bordered flex-1"
          required
        />
        <button
          type="submit"
          className={`btn ${editingId ? 'btn-success' : 'btn-primary'}`}
        >
          {editingId ? 'Simpan' : 'Tambah'}
        </button>
        {editingId && (
          <button
            type="button"
            onClick={handleCancel}
            className="btn btn-outline"
          >
            Batal
          </button>
        )}
      </div>
    </form>
  )
}

export default TodoForm


