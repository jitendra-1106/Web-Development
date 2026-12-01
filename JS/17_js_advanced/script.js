
async function sleep() {

    // Returns a Promise that resolves with 45 after 1 second.
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(45);
        }, 1000);
    });
}


// Async functions always return a Promise.
// Here a, b and c are not defined, so calling sum() causes a ReferenceError.
async function sum() {
    return a + b + c;
}


// IIFE (Immediately Invoked Function Expression).
// This async function executes immediately without a separate function call.
(async function main() {

    // var is hoisted within the function scope.
    // Its declaration is processed before execution, but assignment happens later.
    // Therefore, a1 is undefined at this point.
    console.log(a1);


    // await waits for the Promise to settle and returns its resolved value.
    // sleep() resolves with 45 after 1 second.

    // let a = await sleep();
    // console.log(a);

    // let b = await sleep();
    // console.log(b);


    // Array destructuring assigns values according to their positions (indexes).
    // x = 1, y = 5 and rest = 7.
    // Remaining elements are ignored.
    // let [x, y, rest] = [1, 5, 7, 8, 9, 10];
    // console.log(x, y, rest);


    // Object destructuring extracts values using property names.
    let obj = {
        a: 1,
        b: 2,
        c: 3
    };

    let {a, b} = obj;
    console.log(a, b);


    let arr = [1, 4, 6];

    // Accessing array elements using indexes and adding them directly.
    console.log(arr[0] + arr[1] + arr[2]);


    // Passing array elements as separate arguments.
    // sum() has no parameters and a, b, c are not defined.
    // Therefore, its Promise will be rejected with a ReferenceError.
    console.log(sum(arr[0], arr[1], arr[2]));


    // Spread syntax (...) expands array elements into separate arguments.
    // Equivalent to sum(1, 4, 6).
    // The same ReferenceError occurs because sum() is not correctly defined.
    console.log(sum(...arr));


    // var is function-scoped, so its declaration is hoisted to the top of main().
    // Its value is assigned 6 here, after the earlier console.log(a1).
    var a1 = 6;

})();


// This code will throw a ReferenceError because let and const are hoisted
// but cannot be accessed before initialization due to the Temporal Dead Zone (TDZ).
// Unlike var, they are not initialized with undefined during hoisting.


// console.log(a1);

// (async function main(){ 
//     let obj = {
//         a: 1, 
//         b: 2,
//         c: 3
//     }

//     let {a, b} = obj
//     console.log(a, b)

//     let arr = [1, 4, 6]
//     console.log(sum(arr[0], arr[1], arr[2]))
//     console.log(sum(...arr))

    
// })()

// var a1 = 6;


// const sleep = async ()=>{
//     return new Promise((resolve, reject)=>{
//         setTimeout(() => {
//             resolve(45)
//         }, 1000);
//     })
// }

// const sum = async (a, b, c)=>{
//     return a+b+c
// }