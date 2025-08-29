"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.stimulateTask1 = stimulateTask1;
function stimulateTask1(time) {
    return new Promise((resolve) => {
        setTimeout(() => resolve(`Task done in ${time} ms`), time);
    });
}
