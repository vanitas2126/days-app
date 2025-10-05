import React from 'react'
import TodoItem, { Todo } from './TodoItem'

interface TodoListProps {
  todos: Todo[]
  onDelete: (id: number) => void
  onEdit: (id: number) => void
  editingId: number | null
}

const TodoList: React.FC<TodoListProps> = ({ todos, onDelete, onEdit, editingId }) => {
  if (todos.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="text-6xl mb-4">✨</div>
        <p className="text-xl text-base-content/70">
          Tidak ada todo ✨
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDelete={onDelete}
          onEdit={onEdit}
          isEditing={editingId === todo.id}
        />
      ))}
    </div>
  )
}

export default TodoList


