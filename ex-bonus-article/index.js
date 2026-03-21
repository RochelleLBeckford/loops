/*
& Bonus Article -> Nested Loops

& Loops Revisited
~ Loops allow you to repeatedly execute a block of code, making your program more efficient and powerful. Doing repetitive work is what computers are best at
*/

//~ While loop
let countdown = 3;
while (countdown > 0) {
    console.log(countdown);
    countdown--;
}
console.log('Liftoff! 🚀');
/*
~ The output:
    ~ 3
    ~ 2
    ~ 1
    ~ Liftoff! 🚀
*/


//~ For loop
for (let i = 0; i < 9; i++) {
    console.log(i);
}
/*
~ The output:
    ~ 0
    ~ 1
    ~ 2
    ~ 3
    ~ 4
    ~ 5
    ~ 6
    ~ 7
    ~ 8
*/

/*
~ while loop -> run a block of code for as lomg as a certain condition is true
~ for loop -> run a code lock a specific number of times

~ In the code block above the while loop rus as long as the value of the countdown is above zero, whereaas the for loop will run nine times and log the values of i from 0 to 8

~ However if we need to perform a repetitive task within another repetitive task a nested for loop is needed
*/

/*
& Nested Loops
~ A nested for loop occurs wehn there is a conditional statement inside another conditional statement . A loop inside another loop

~ In essence think of the solar system; in the solar system, Earth is simultaneously rotating around the sun while the moon rotates around the Earth. These events occue concurrently and if one were to stop the whole solar system would too. This is just like nested loops.

~ Nested loops help us identify when specific conditions are met. The inside loop will not run if the outer loop does not run

~ Nested loops use the if and for keywords to tell the computer the steps to take in a program based on certain conditions. The inner loop executes its entire cycle for each iteration of the outer loop.
*/

/*
& Real-World Example: Multiplication Table
~ One common use case for nested loops is generating a multiplication table:
*/
for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 3; j++) {
        console.log(`${i} * ${j} = ${i * j}`);
    }
}

/*
& The Breakdown of the above two nested for loops:

~ 1. Outer i loop
    ~ let i = 1; -> Initialize a varible i with the value 1
    ~ i <= 3; -> The loop will continue as long as i is less than or equal to 3
    ~ i++ -> After each iteration, increment i by 1
    ~ So the outer loop will run for i values of 1,2,3
~ 2. Inner j loop
    ~ let j = 1; -> Intialize a variable j with the value 1
    ~ j <= 3; -> The loop will continue as long as j is less than or equal to 3
    ~ j++ -> After each iteration, increment j by 1
    ~ The inner loop runs completely for each iteration of the outer loop. For every value of i (1, 2, 3), the inner loop will run for j values of 1, 2, & 3
~ 3. Logging the Table
    ~ Inside the inner loop, we log the multiplication of i & j with the console.log(`${i} * ${j} = ${i * j}`);. This gives each multiplication operation within the specified range
    ~ The output:
        ~ 1 * 1 = 1
        ~ 1 * 2 = 2
        ~ 1 * 3 = 3
        ~ 2 * 1 = 2
        ~ 2 * 2 = 4
        ~ 2 * 3 = 6
        ~ 3 * 1 = 3
        ~ 3 * 2 = 6
        ~ 3 * 3 = 9
    ~ The logic works like this:
        ~ The outer loop controls the rows of the table (i values)
        ~ The inner loop controls the columns of the table (i values)
~ Mastering the concept of nested loops in JS is a critical tool for solving complex data structures & algorithm problems. 
*/
