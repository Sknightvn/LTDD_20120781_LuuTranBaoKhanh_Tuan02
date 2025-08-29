"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getNumberAfterOneSecond = getNumberAfterOneSecond;
function getNumberAfterOneSecond() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(10);
        }, 1000);
    });
}
