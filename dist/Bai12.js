"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runTask = runTask;
const Bai5_1 = require("./Bai5");
async function runTask() {
    const result = await (0, Bai5_1.simulateTask)(2000);
    console.log(result);
}
