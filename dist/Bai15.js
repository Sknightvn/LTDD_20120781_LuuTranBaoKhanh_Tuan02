"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sequentialCalls = sequentialCalls;
const Bai14_1 = require("./Bai14");
async function sequentialCalls() {
    const res1 = await (0, Bai14_1.triple)(1);
    const res2 = await (0, Bai14_1.triple)(res1);
    console.log("Sequential result:", res2);
}
;
