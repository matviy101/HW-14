
// task 1
function process (text, delay) {
    return new Promise (resolve => {
        setTimeout(() => {
            resolve(text);
        }, delay);
    })
}

const p1 = process("value1", 1000);
const p2 = process("value2", 2000);
const p3 = process("value3", 3000);

Promise.all([p1, p2, p3])
.then((results) => {
    console.log(results + " - task1");
}).catch((results) => {
    console.log(results);
})


//task2
function randomDelay (variable) {
    const delay = Math.floor(Math.random() * 4000) + 1000;

    return new Promise (resolve => {
        setTimeout(() => resolve(variable), delay);
    })
}

const value1 = randomDelay("v1");
const value2 = randomDelay("v2");
const value3 = randomDelay("v3");

Promise.race([value1, value2, value3]).then((value) => console.log(value + " - task2")).catch((value) => console.log(value));