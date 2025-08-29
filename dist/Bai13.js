"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleError = handleError;
const Bai3_1 = require("./Bai3");
async function handleError() {
    try {
        await (0, Bai3_1.rejectAfterOneSecond)();
    }
    catch (error) {
        console.error("Error occurred:", error);
    }
}
