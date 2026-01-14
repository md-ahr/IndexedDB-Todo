import { useLiveQuery } from "dexie-react-hooks";
import db from "../config/local-db";
import { TodoItem } from "./TodoItem";
import { TodoForm } from "./TodoForm";
import type { Todo } from "../types";

export const TodoList = () => {
  const todoList: Todo[] = useLiveQuery(() => db.todoList.toArray()) || [];

  const addTodo = async (text: string) => {
    await db.todoList.add({
      text,
      completed: false,
    } as Todo);
  };

  const toggleTodo = async (id: number) => {
    const todo = todoList.find((item) => item.id === id);
    await db.todoList.update(id, {
      completed: !todo?.completed,
    });
  };

  const deleteTodo = async (id: number) => {
    await db.todoList.delete(id);
  };

  const completedCount = todoList.filter((todo) => todo.completed).length;
  const totalCount = todoList.length;

  return (
    <div className="max-w-2xl mx-auto p-4 md:p-6">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 text-center">
        Todo List
      </h1>

      <TodoForm onAdd={addTodo} />

      <div className="space-y-2 mb-4">
        {totalCount === 0 ? (
          <p className="text-center text-gray-500 py-8">
            No todos yet. Add one above!
          </p>
        ) : (
          todoList.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          ))
        )}
      </div>

      {totalCount > 0 && (
        <div className="mt-6 py-3 text-base bg-blue-100 text-black text-center rounded">
          {completedCount} of {totalCount} tasks completed
        </div>
      )}
    </div>
  );
};
