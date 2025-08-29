"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.asyncHello = asyncHello;
async function asyncHello() {
    return await new Promise((resolve) => setTimeout(() => resolve("Hello async"), 2000));
}
