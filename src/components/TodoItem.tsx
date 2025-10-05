import React from 'react'

export interface Todo {
  id: number
  text: string
  completed: boolean
}

interface TodoItemProps {
  todo: Todo
  onDelete: (id: number) => void
  onEdit: (id: number) => void
  isEditing: boolean
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onDelete, onEdit, isEditing }) => {
  return (
    <div className="card bg-base-100 shadow-sm border border-base-300">
      <div className="card-body p-4">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <p className="text-base-content">{todo.text}</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => onEdit(todo.id)}
              className="btn btn-sm btn-outline btn-primary"
              disabled={isEditing}
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="btn btn-sm btn-error"
            >
              Hapus
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TodoItem


