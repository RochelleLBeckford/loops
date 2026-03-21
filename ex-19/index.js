/*
& Lucky Number

& while Loops
~ The while loop uses a condition that is either true or false

~ while (condition) {
~     code here
~ }

~ As long as the condition is true, the code in the while loop will run.
~ Otherwise, the loop ends when the condition becomes false

~ This logic is quite similar to how we used if statements. The difference is that instead of executing once if a condition is true, the while loop executes it again and again while that condition is true
*/

/*
& Practice using while loops to see what your lucky number could be

~ Define a luckyNumber and set it to your favorite number
~ Next, create a guess variabnle that is between 1 & 10, using Math.floor() and Math.random() methods
~ Then create a while loop that runs as long as the guess and the luckyNumber are not equal. Each time, print the incorrect number and then print the luckyNumber outside the loop

~ The output should be the following:
    ~ Nope, it isn't 5
    ~ Nope, it isn't 9
    ~ Nope, it isn't 4
    ~ My lucky number is 10!
*/

const luckyNumber = 15;
let guess = Math.floor(Math.random() * 15) + 1;
let question = 'What is your lucky number?'
// console.log(guess);

console.log(question);

//~ This loop checks if guess is 15
while (guess !== 15) {
    //~ If it is not 15, then print this
    console.log("Nope, it isn't " + guess);
    //~ The loop runs again checking another random number to see if it is 15.
    guess = Math.floor(Math.random() * 15) + 1;
}
//~ If the number is 15, the loop stops and then prints the following:
console.log('My lucky number is ' + luckyNumber + '!');


