
console.log("This is promises")

// Math.random() generates a random number between 0 (inclusive) and 1 (exclusive).

let prom1 = new Promise((resolve, reject) => {
    let a = Math.random();

    // Rejects the Promise if the random number is less than 0.5.
    if (a < 0.5) {
        reject("No random number was not supporting you")
    }
    else {
        // Executes the callback after a delay of 3 seconds.
        setTimeout(() => {
            console.log("Yes I am done")
            resolve("jk")
        }, 3000);
    }
})

let prom2 = new Promise((resolve, reject) => {
    let a = Math.random();

    if (a < 0.5) {
        reject("No random number was not supporting you 2")
    }
    else {
        // Executes the callback after a delay of 1 second.
        setTimeout(() => {
            console.log("Yes I am done 2")
            resolve("jk 2")
        }, 1000);
    }
})


// The parameter name can be anything; here, 'a' receives the resolved value.
// prom1.then((a) => {
//     console.log(a)
// })

// The parameter 'err' receives the rejection reason.
// prom1.catch((err) => {
//     console.log(err)
// })

// Chaining .then() and .catch() handles both success and failure.
// prom1.then((a) => {
//     console.log(a)
// }).catch((err) => {
//     console.log(err)
// })

// prom2.then((a) => {
//     console.log(a)
// }).catch((err) => {
//     console.log(err)
// })


// PROMISE.ALL()

// Promise.all() waits for all Promises to fulfill.
// It returns an array of resolved values in the original order.
// If even one Promise rejects, Promise.all() rejects immediately.
// It does not cancel the other Promises.

let p3 = Promise.all([prom1, prom2])

p3.then((a) => {
    console.log(a)
}).catch(err => {
    console.log(err)
})


// PROMISE.ALLSETTLED()

// Promise.allSettled() waits for all Promises to settle.
// It returns the status and value/reason of every Promise.
// It does not reject just because one of the Promises rejects.

// let p3 = Promise.allSettled([prom1, prom2])
// p3.then((a) => {
//     console.log(a)
// })


// PROMISE.RACE()

// Promise.race() settles with the result of the first Promise to settle.
// The first Promise may be fulfilled or rejected.
// It does not wait for all Promises to finish.

// let p3 = Promise.race([prom1, prom2])
// p3.then((a) => {
//     console.log(a)
// }).catch(err => {
//     console.log(err)
// })


