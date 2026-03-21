//& Based Numbers
/*
& Notes
~ Loops can be used to perform the same operations over and over.
~ A while loop runs as long as a condition is true
~ A for loop runs a certain amount of times, based on an iterator variable
~ The continue keyword ends the current iteration in a loop, given a true condition
~ The break keyword exits the loop entirely, given a true condition
*/

/*
& Create a program that converts an integer into its equivalent binary number [1's and 0's]

~ The program starts with a myNumber variable, initialized to an integer of your choosing, followed by a binary variable set to an empty string
~ Then use a loop to go from myNumber down to 0, reducing myNumber by half each time using Math.floor(myNumber / 2)

~ In each iteration of the loop:
    ~ Determine the remainder of dividing myNumber by 2 using the % operator
    ~ If the remainder is 0, the next binary digit is '0'
    ~ If the remainder is 1, the next binary digit is '1'
    ~ Prepend this digit to the binary string (i.e. add it to the beginning of the string)
~ Then, update myNumber by dividing it by 2 and rounding down with Math.floor()
~ When the loop ends, the binary string will contain the correct binary representation of the original number
*/

// const myNumber = 34;
// const myNumber = 15;
const myNumber = 50;
//~ This empty string will store the binary value
let binary = '';

/*
~ Initializes the loop counter starting at 34
~ The loop continues while i is greater than or equal to 1
~ After each iteration, update i by dividing by 2 and rounding down due to Math.floor
    ~ 34 -> 17 -> 8 -> 4 -> 2 -> 1 -> 0 (the loop stops)
*/
for (let i = myNumber; i >= 1; i = Math.floor(i / 2)) {
    //~ checks if i / 2 has a 0 remainder
    if (i % 2 === 0) {
        //~ If the remainder is 0 add 0 to the front of the binary string
        binary = '0' + binary
    } else {
        //~ If the remainder is 1 add 1 to the front of the binary string
        binary = '1' + binary
    }
}
//~ Print the binary string
console.log('The binary number for ' + myNumber + ' is ' + binary);

