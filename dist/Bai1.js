"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.delayedHello = void 0;
const delayedHello = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Hello Async");
        }, 2000);
    });
};
exports.delayedHello = delayedHello;
