/*
& Dice Doubles
~ If you roll two dice, the change that both of them come up with the same value is slightlty less than 17% -> use loops to depcit this
~ Start with two variables, die1 & die2, each set with a random value between 1 & 6
~ Track the dice rolls by initializing a numberOfRolls at 0
~ Use a while loop
    ~ Runs as long as die1 is not equal to die2
    ~ When they're not equal, increment numberOfRolls and reset the die1 and die2 to a new random number between 1 & 6
~ When double values are rolled, the loop should stop and the output should look like the following:
    ~ Roll 1: 2
    ~ Roll 2: 5
    ~ Roll 1: 1
    ~ Roll 2: 1
    ~ Number of rolls: 1
~ Note: Make sure to use console.log() to match the output shown above
*/

// let die1 = 1;
// let die2 = 5;
let die1 = Math.floor(Math.random() * 6) + 1;
let die2 = Math.floor(Math.random() * 6) + 1;

let numberOfRolls = 0;

while (die1 !== die2) {
    numberOfRolls++;
    // console.log('What roll are we on? ' + numberOfRolls);
    die1 = Math.floor(Math.random() * 6) + 1;
    // console.log('Now die1 is: ' + die1);
    // console.log('Roll 1: ' + die1);
    die2 = Math.floor(Math.random() * 6) + 1;
    // console.log('Now die2 is:' + die2);
    // console.log('Roll 2: ' + die2);
    console.log();
}
console.log('Roll 1: ' + die1);
console.log('Roll 2: ' + die2);

console.log('Number of rolls: ' + numberOfRolls);

