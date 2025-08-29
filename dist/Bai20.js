"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchWithTimeout = fetchWithTimeout;
const Bai18_1 = require("./Bai18");
async function fetchWithTimeout(id) {
    const timeout = new Promise((_, reject) => setTimeout(() => reject("Timeout"), 2000));
    return await Promise.race([(0, Bai18_1.fetchUser)(id), timeout]);
}
