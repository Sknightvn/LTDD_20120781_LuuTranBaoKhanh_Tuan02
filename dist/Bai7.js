"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.stimulateTask2 = stimulateTask2;
function stimulateTask2(time) {
    return new Promise((resolve) => {
        setTimeout(() => resolve(`Task done in ${time} ms`), time);
    });
}
