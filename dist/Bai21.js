"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTodo = getTodo;
async function getTodo() {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
    return await response.json();
}
