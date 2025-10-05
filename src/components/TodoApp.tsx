import React, { useState } from 'react'
import TodoList from './TodoList'
import TodoForm from './TodoForm'
import { Todo } from './TodoItem'

const TodoApp: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([])
  const [editingId, setEditingId] = useState<number | null>(null)

  const addTodo = (text: string) => {
    if (text.trim()) {
      const newTodo: Todo = {
        id: Date.now(),
        text: text.trim(),
        completed: false,
      }
      setTodos((prev) => [...prev, newTodo])
    }
  }

  const updateTodo = (id: number, newText: string) => {
    if (newText.trim()) {
      setTodos((prev) => prev.map((todo) => (todo.id === id ? { ...todo, text: newText.trim() } : todo)))
      setEditingId(null)
    }
  }

  const deleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  const startEdit = (id: number) => {
    setEditingId(id)
  }

  const cancelEdit = () => {
    setEditingId(null)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-primary">
          Todo App
        </h1>

        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <TodoForm
              onSubmit={addTodo}
              editingId={editingId}
              todos={todos}
              onUpdate={updateTodo}
              onCancel={cancelEdit}
            />

            <TodoList
              todos={todos}
              onDelete={deleteTodo}
              onEdit={startEdit}
              editingId={editingId}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default TodoApp


