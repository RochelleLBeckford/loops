/*
& Not Tell Lies

& Iterators in Loops
~ In loops the variable updates, these variables are also known as iterators

~ let i = initialValue;
~ while (condition) {
~   Update the i iterator variable
~ }

~ To 'iterate' means to run the code in a loop once
~ When the i iterator variable has reached a value that sets the loop's condition to false, we can successfully exit the loop
*/

/*
& for loops
~ works differently than a while loop for we can determine how many times we want it to run:

~ for (let i = initialValue; condition; updateIterator) {
~   code here
~ }

~ The breakdown:
    ~ 1st we define an i itereator variable with an intialValue
    ~ Before the first or next interation, we test the i variable in the condition statement. If we get true, we run the code. Otherwise we exit the loop
    ~ After each interation, we updateIterator and change the value of i

~ As the value of i changes, it should eventually cause the condition statemment to return false so we can exit the for loop:

~ for (let i = 1; i <= 10; i++) {
~   console.log(i);
~ }

~ What are the parts of the for loop doing:
    ~ let i = 1 -> initializes an iterator variable
    ~ i <= 10; -> the conditional statement that is tested before each iteration
    ~ i++ -> this increments the iterator variable by 1 after each interation

~ The ++ operator increments a number value by 1.
    ~ Same as writing i = i + 1
*/
for (let i = 1; i <= 10; i++) {
    console.log(i);
}
console.log();

/*
~ The output:
    ~ 1
    ~ 2
    ~ 3
    ~ 4
    ~ 5
    ~ 6
    ~ 7
    ~ 8
    ~ 9
    ~ 10

~ Because we want i to chhange each time in the loop, we use the let keyword.
~ We use a logical evaluation to determine if the current value of i is less than or equal to 10
~ After each iteration we add 1 to the value of i (i.e. i++)
*/

for (let i = 1; i <= 3; i++) {
    console.log('Beetlejuice!');
}

/*
~ The output:
    ~ Beetlejuice!
    ~ Beetlejuice!
    ~ Beetlejuice!
*/

/*
& Create a program that uses for loops to make short work of the following:
~ Suppose you got detention and the professor asks you to write a phrase 100 times
~ Use the for loop to log the following message to the Console 100 times:
    ~ I Must Not Tell Lies
~ This is where we begin to see the true power of computing. What takes humans hours can take a computer microseconds 🤯
*/

for (let i = 1; i <= 100; i++) {
    console.log('I Must Not Tell Lies');
}
console.log('Did I lie though? I was framed!!😤');

