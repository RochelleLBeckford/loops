/*
& Duck Duck Goose

~ Another popular way we can control the flow of our JS code is with loops!
~ Sometimes you need to repeat a particular action numerous times in a program. It could seem fine at first but that could get overwhelming over time
*/
//~ For example, what if we wanted to say 'Beetlejuice!' exactly 3 times
console.log('Beetlejuice!');
console.log('Beetlejuice!');
console.log('Beetlejuice!');
console.log();

/*
~ Does not seem bad for 3 statements, but what about 20? or 100? or even thousands more?
~ In programming, loops are used to repeat a block of code based on a certain condition
~ How loops work is similar to how cars may circle a roundabout and leave when a certain condition is met (like taking the desired exit)
*/

/*
& Demonstrate how a while loop works by mimicking the classic game of Duck Duck Goose
~ In the game, a player walks around a circle of peers to pat each of their heads. They will either say 'Duck' or 'Goose.
~ If they say 'Goose', the player is chased around the circle by the person they patted, to be tagged.
~ After the person tags the player, it is their turn to walk around the circle
*/


let randomNumber = Math.floor(Math.random() * 10);

while (randomNumber !== 7) {
    console.log('Duck 🦆');
    randomNumber = Math.floor(Math.random() * 10);
}

console.log("Goose! 🪿");

