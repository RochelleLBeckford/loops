//& Even The Odds

/*
& continue
~ JS provides a few keywords that are used to navigate loops in a cool way

~ 1st The continue keyword
    ~ If a given condition is true, the continue keyword ends the current iteration in a given for or while loop
// */
// for (let i = 0; i < 5; i++) {
//     if (i == 1) {
//         continue;
//     }
//     console.log(i);
// }
// console.log();

/*
~ The output:
    ~ 0
    ~ 2
    ~ 3
    ~ 4
~ 1 is missing since continue skips that iteration
*/

//& break
/*
~ The other keyword that ends the loops early is the break keyword

~ If a given condition in a loop is true, this keyword ends the loop altogether and the program resumes on the line immediately after the closing curly bracket of the loop
*/
// for (let i = 0; i < 5; i++) {
//     if (i == 3) {
//         break;
//     }
//     console.log(i);
// }
/*
~ The output:
    ~ 0
    ~ 1
    ~ 2
~ Since i = 3 the break keyword ends the loop at 3.
*/

/*
& Use continue and break keywords for even and odd numbers
~ 1st -> It begins with a for loop that iterates from 1 to 50
~ If the iterator variable i is odd, use the continue keyword to skip this iteration. Otherwise, log the number to the Console.
~ If the iterator variable is equal to 42, log 42 to the Console and use the break keyword to exit the loop

~ Note -> Use number % 2 == 1 to find if a given number is odd
*/
// let number = i;

// for (let i = 1; i < 50; i++) {
//     // ~ if the remainder is 1 then use continue to skip that odd number
//     if (i % 2 == 1 ) {
//         continue;
//     }
//     // console.log(i);
//     if (i == 42) {
//         break;
//     }
//     console.log(i);
// }

/*
~ Prior block of code only output to 40 and i did not use the correct if/else if/else statements which makes the code easier to understand and now outputs to 42
*/
// ~ Loop through numbers 1 to 50
for (let i = 1; i <= 50; i++) {
    //~ Use modulo to check to see which numbers are odd
    if (i % 2 === 1) {
        //~ If the number is odd use continue to skip to the next iteration
        continue;
    } //~ Check if i is 42
    else if (i === 42) {
        //~ If i is 42 the print it
        console.log(i);
        //~ Then use break to end the loop
        break;
    } //~ If reach here, must be an even number and not 42. Thus print it
    else {
        console.log(i);
    }
}
