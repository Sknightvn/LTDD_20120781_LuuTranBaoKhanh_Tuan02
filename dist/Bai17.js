"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.iteratePromises = iteratePromises;
const Bai14_1 = require("./Bai14");
async function iteratePromises() {
    const promises = [(0, Bai14_1.triple)(1), (0, Bai14_1.triple)(2), (0, Bai14_1.triple)(3)];
    for await (const res of promises) {
        console.log("Iterated result:", res);
    }
}
