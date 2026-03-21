/*
& Fibonacci Sequence
~ There's strength in numbers, but there's also beauty in them
~ The Fibonacci Sequence is a special list of numbers where each one is the sum of the two previous numbers (after 0 and 1):
    ~ 0, 1, 1, 2, 3, 5, 8, 13, 21, 34
~ Examples of the sequence are found in nature, including tree branches and pine cone scales
~ Use a for loop to log the first 10 fibonacci numbers
    ~ The first two numbers, 0 and 1, can be saved to firstFib and secondFib variables and logged directly to the console
    ~ Use a loop to generate the nextFib variable for the next Fibonacci number
~ Notes: Inside the loop, make sure to properly reassign firstFib and secondFib after generating the next number
*/

let firstFib = 0;
console.log('First fibonacci number: ' + firstFib);
let secondFib = 1;
console.log('Second fibonacci number: ' + secondFib);

//~ Goal is first 10 fibonacci numbers so 8 more are needed since logged the first 2
    //~ 0, 1 already logged, need to start from index of 2
for (let i = 2; i < 10; i++) {
    // console.log(i);
    let nextFib = firstFib + secondFib;
    console.log('The next fibonacci number is ' + nextFib);

    //~ Reassign the variables firstFib and secondFib
    firstFib = secondFib;
    secondFib = nextFib;
}

