"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.filterTodos = filterTodos;
async function filterTodos() {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos");
    const todos = await response.json();
    return todos.filter((todo) => !todo.completed);
}
