import Dexie from "dexie";
import type { Todo } from "../types";

export interface TodoDatabase extends Dexie {
  todoList: Dexie.Table<Todo, number>;
}

const db = new Dexie("AhrTodo");

db.version(1).stores({
  todoList: "++id, text, completed",
});

export default db as TodoDatabase;
