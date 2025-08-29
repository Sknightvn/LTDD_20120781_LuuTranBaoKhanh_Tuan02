"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.triple = triple;
async function triple(num) {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return num * 3;
}
