import { delayedHello } from "./Bai1";
import { getNumberAfterOneSecond } from "./Bai2";
import { rejectAfterOneSecond } from "./Bai3";
import { getRandomNumber } from "./Bai4";
import { simulateTask } from "./Bai5";
import { stimulateTask1 } from "./Bai6";
import { stimulateTask2 } from "./Bai7";
import { chainPromise } from "./Bai8";
import { filterEvenNumber } from "./Bai9";
import {task} from "./Bai10";
import { asyncHello } from "./Bai11";
import { runTask } from "./Bai12";
import { handleError } from "./Bai13";
import { triple } from "./Bai14";
import { sequentialCalls } from "./Bai15";
import { parallelCalls } from "./Bai16";
import { iteratePromises } from "./Bai17";
import { fetchUser } from "./Bai18";
import { fetchUsers } from "./Bai19";
import { fetchWithTimeout } from "./Bai20";
import { getTodo } from "./Bai21";
import { multipleTodos } from "./Bai22";
import { filterTodos } from "./Bai23";
import { postData } from "./Bai24";
import { downloadFile } from "./Bai25";
import { waitFiveSeconds } from "./Bai26";





//Bài 1
delayedHello().then((message) => {
    console.log(message);
});

//Bài 2
getNumberAfterOneSecond().then((num) => {
    console.log(num);
});

//Bài 3
rejectAfterOneSecond().then(() => {

})
.catch((error) => {
    console.log(error.message);
});

//Bài 4
getRandomNumber()
    .then((number) => {
        console.log("Generated number:", number);
    })
    .catch((error) => {
        console.error("Error:", error.message);
    }); 

//Bài 5
simulateTask(2000).then((message) => {
    console.log(message);
})

//Bài 6
Promise.all([
    stimulateTask1(1000),
    stimulateTask1(2000),
    stimulateTask1(1500)
]).then(results => {
    console.log("All task completed");
    console.log(results);
});

//Bài 7
Promise.race ([
    stimulateTask2(1000),
    stimulateTask2(2000),
    stimulateTask2(1500),
]).then(result => {
    console.log("First task completed: ",result);
})

//Bài 8
Promise.resolve(2).then((num) => num * num)
    .then((num) => num * 2)
    .then((num) => num + 5)
    .then((result) => {
        console.log("Bài 8 kết quả:", result);
    });

//Bài 9
filterEvenNumber([1, 2, 3, 4, 5, 6]).then((arrEvenNumber) => 
console.log(arrEvenNumber))

//Bài 10
task(true).then((result) => console.log(result))
    .catch((err) => console.error(err))
    .finally(() => console.log("Done"))

task(false).then((result) => console.log(result))
    .catch((err) => console.error(err))
    .finally(() => console.log("Done"))

//Bài 11
asyncHello().then((message) => console.log(message));

//Bài 12
runTask();

//Bài 13
handleError();

//Bài 14
triple(5).then((result) => console.log("Triple result:", result));

//Bài 15
sequentialCalls();

//Bài 16
parallelCalls();

//Bài 17
iteratePromises();

//Bài 18
fetchUser(1).then((user) => console.log("Fetched user:", user));

//Bài 19
fetchUsers([1, 2, 3]).then((users) => console.log("Fetched users:", users));

//Bài 20
fetchWithTimeout(1).then((user) => console.log("Fetched user:", user))
    .catch((error) => console.error("Error:", error));

//Bài 21
getTodo().then((todo) => console.log("Fetched todo:", todo));

//Bài 22
multipleTodos();

//Bài 23
filterTodos().then((todos) => console.log("Fetched todos:", todos));

//Bài 24
postData().then((data) => console.log("Posted data:", data));

//Bài 25
downloadFile().then(() => console.log("File downloaded successfully"));

//Bài 26
waitFiveSeconds().then(() => console.log("Waited 5 seconds successfully"));