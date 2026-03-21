/*
& Swag Raffle
~ Running a swag raffle and need to return 10 of the same number by picking random numbers between 0 - 99

~ Define a count variable to 0
~ Define a targetNumber variable that is randomly set between 0 & 99
~ Run a while loop until count is equal to 10
~ Inside the loop, set a drawNumber variable to a random number between 0 & 99
    ~ If drawNumber is equal to targetNumber, increment the count by 1 and log 'Match'
    ~ Otherwise, do not increment the count and log 'No Match'
~ Outside the loop, log a message indicating the targetNumber was drawn 10 times:
    ~ 'The number 7 was found 10 times.'
*/

let count = 0;
//~ Don't need to add 1 to 'Math.floor(Math.random() * 100)' since counting from 0 to 99
    //~ Math.floor(Math.random() * 100) since it will never return 100 but will return 99
const targetNumber = Math.floor(Math.random() * 100);

// console.log(targetNumber);

while (count < 10) {
    let drawNumber = Math.floor(Math.random() * 100);
    if (drawNumber === targetNumber) {
        count++;
        console.log(drawNumber
            + ' and ' + targetNumber + ' are a Match');
    }
    // console.log(drawNumber + ' not equal to ' + targetNumber + ' -> No Match');
    else {
        console.log('No Match');

    }

}
console.log('The targetNumber = ' + targetNumber + ' was drawn ' + count + ' times');


