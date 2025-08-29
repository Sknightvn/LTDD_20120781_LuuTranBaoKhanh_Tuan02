"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchUsers = fetchUsers;
const Bai18_1 = require("./Bai18");
async function fetchUsers(ids) {
    return await Promise.all(ids.map(id => (0, Bai18_1.fetchUser)(id)));
}
