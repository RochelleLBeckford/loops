/*
& Odd Cubes
~ When multiplying a number by itself three times, you're cubing it (3^3 = 3 x 3 = 27)
~ Create a program that finds the total of all the cubed odd numbers between 1 & limit
~ i.e. if limit is 7, the total should be 343:
    ~ 1^3 + 3^3 + 5^3 + 7^3
    ~ = 1 + 27 + 125 + 343
    ~ = 496
~ Define a limit variable with a number value like 7
~ Define a total with an initial value of 0
~ Use a for loop to iterate from 1 up to the limit and do the following each time:
    ~ Cube only the odd numbers (1, 3, 5, etc.)
    ~ Add each cubed number to your total
~ Note: If the limit itself is odd, cube it too
~ Log the total to the console
*/

// let cube = 3 ** 3;
// console.log(cube);

let limit = 7;
let total = 0;

//~ Remember to use let when declaring i in the for loop
for (let i = 1; i <= limit; i++) {
    if (i % 2 === 1) {
        console.log('What is the value of i in this iteration: ' + i);
        console.log(i ** 3);
        total = total + (i ** 3);
    }
    // else if (i % 2 === 0) {
    //     continue;
    // }
    // console.log(i ** 3);
}

// console.log(i);
console.log('The total after adding each cubed number is ' + total);

