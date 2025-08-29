"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.multipleTodos = multipleTodos;
const Bai21_1 = require("./Bai21");
async function multipleTodos() {
    for (let i = 1; i <= 3; i++) {
        const todo = await (0, Bai21_1.getTodo)();
        console.log("Todo:", todo);
    }
}
