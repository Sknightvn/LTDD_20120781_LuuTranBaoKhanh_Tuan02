"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Bai1_1 = require("./Bai1");
const Bai2_1 = require("./Bai2");
const Bai3_1 = require("./Bai3");
const Bai4_1 = require("./Bai4");
const Bai5_1 = require("./Bai5");
const Bai6_1 = require("./Bai6");
const Bai7_1 = require("./Bai7");
const Bai9_1 = require("./Bai9");
const Bai10_1 = require("./Bai10");
const Bai11_1 = require("./Bai11");
const Bai12_1 = require("./Bai12");
const Bai13_1 = require("./Bai13");
const Bai14_1 = require("./Bai14");
const Bai15_1 = require("./Bai15");
const Bai16_1 = require("./Bai16");
const Bai17_1 = require("./Bai17");
const Bai18_1 = require("./Bai18");
const Bai19_1 = require("./Bai19");
const Bai20_1 = require("./Bai20");
const Bai21_1 = require("./Bai21");
const Bai22_1 = require("./Bai22");
const Bai23_1 = require("./Bai23");
const Bai24_1 = require("./Bai24");
const Bai25_1 = require("./Bai25");
const Bai26_1 = require("./Bai26");
//Bài 1
(0, Bai1_1.delayedHello)().then((message) => {
    console.log(message);
});
//Bài 2
(0, Bai2_1.getNumberAfterOneSecond)().then((num) => {
    console.log(num);
});
//Bài 3
(0, Bai3_1.rejectAfterOneSecond)().then(() => {
})
    .catch((error) => {
    console.log(error.message);
});
//Bài 4
(0, Bai4_1.getRandomNumber)()
    .then((number) => {
    console.log("Generated number:", number);
})
    .catch((error) => {
    console.error("Error:", error.message);
});
//Bài 5
(0, Bai5_1.simulateTask)(2000).then((message) => {
    console.log(message);
});
//Bài 6
Promise.all([
    (0, Bai6_1.stimulateTask1)(1000),
    (0, Bai6_1.stimulateTask1)(2000),
    (0, Bai6_1.stimulateTask1)(1500)
]).then(results => {
    console.log("All task completed");
    console.log(results);
});
//Bài 7
Promise.race([
    (0, Bai7_1.stimulateTask2)(1000),
    (0, Bai7_1.stimulateTask2)(2000),
    (0, Bai7_1.stimulateTask2)(1500),
]).then(result => {
    console.log("First task completed: ", result);
});
//Bài 8
Promise.resolve(2).then((num) => num * num)
    .then((num) => num * 2)
    .then((num) => num + 5)
    .then((result) => {
    console.log("Bài 8 kết quả:", result);
});
//Bài 9
(0, Bai9_1.filterEvenNumber)([1, 2, 3, 4, 5, 6]).then((arrEvenNumber) => console.log(arrEvenNumber));
//Bài 10
(0, Bai10_1.task)(true).then((result) => console.log(result))
    .catch((err) => console.error(err))
    .finally(() => console.log("Done"));
(0, Bai10_1.task)(false).then((result) => console.log(result))
    .catch((err) => console.error(err))
    .finally(() => console.log("Done"));
//Bài 11
(0, Bai11_1.asyncHello)().then((message) => console.log(message));
//Bài 12
(0, Bai12_1.runTask)();
//Bài 13
(0, Bai13_1.handleError)();
//Bài 14
(0, Bai14_1.triple)(5).then((result) => console.log("Triple result:", result));
//Bài 15
(0, Bai15_1.sequentialCalls)();
//Bài 16
(0, Bai16_1.parallelCalls)();
//Bài 17
(0, Bai17_1.iteratePromises)();
//Bài 18
(0, Bai18_1.fetchUser)(1).then((user) => console.log("Fetched user:", user));
//Bài 19
(0, Bai19_1.fetchUsers)([1, 2, 3]).then((users) => console.log("Fetched users:", users));
//Bài 20
(0, Bai20_1.fetchWithTimeout)(1).then((user) => console.log("Fetched user:", user))
    .catch((error) => console.error("Error:", error));
//Bài 21
(0, Bai21_1.getTodo)().then((todo) => console.log("Fetched todo:", todo));
//Bài 22
(0, Bai22_1.multipleTodos)();
//Bài 23
(0, Bai23_1.filterTodos)().then((todos) => console.log("Fetched todos:", todos));
//Bài 24
(0, Bai24_1.postData)().then((data) => console.log("Posted data:", data));
//Bài 25
(0, Bai25_1.downloadFile)().then(() => console.log("File downloaded successfully"));
//Bài 26
(0, Bai26_1.waitFiveSeconds)().then(() => console.log("Waited 5 seconds successfully"));
