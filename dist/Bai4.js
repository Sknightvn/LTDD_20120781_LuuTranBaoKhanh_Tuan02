"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRandomNumber = getRandomNumber;
function getRandomNumber() {
    return new Promise((resolve, reject) => {
        const num = Math.random();
        if (num >= 0) {
            resolve(num);
        }
        else {
            reject(new Error("Failed to generate number"));
        }
    });
}
