import { useState } from "react";
import type { Todo } from "../types";
import { TodoItem } from "./TodoItem";
import { TodoForm } from "./TodoForm";

export const TodoList = () => {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: "Complete project proposal", completed: false },
    { id: 2, text: "Review pull requests", completed: true },
    { id: 3, text: "Update documentation", completed: false },
  ]);

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTodos([...todos, newTodo]);
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const completedCount = todos.filter((todo) => todo.completed).length;
  const totalCount = todos.length;

  return (
    <div className="max-w-2xl mx-auto p-4 md:p-6">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 text-center">
        Todo List
      </h1>

      <TodoForm onAdd={addTodo} />

      <div className="space-y-2 mb-4">
        {todos.length === 0 ? (
          <p className="text-center text-gray-500 py-8">
            No todos yet. Add one above!
          </p>
        ) : (
          todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          ))
        )}
      </div>

      {todos.length > 0 && (
        <div className="mt-6 py-3 text-base bg-blue-100 text-black text-center rounded">
          {completedCount} of {totalCount} tasks completed
        </div>
      )}
    </div>
  );
};
