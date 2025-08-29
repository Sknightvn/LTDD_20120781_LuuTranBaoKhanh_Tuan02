"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parallelCalls = parallelCalls;
const Bai14_1 = require("./Bai14");
async function parallelCalls() {
    const [res1, res2, res3] = await Promise.all([(0, Bai14_1.triple)(1), (0, Bai14_1.triple)(2), (0, Bai14_1.triple)(3)]);
    console.log("Parallel results:", res1, res2, res3);
}
