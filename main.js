// Create a small program that prompts the user for a word or phrase and then allows
// them to query specific positions within that string.
// Your application should:
// 1. Use readlineSync.question() to prompt a user for input
// 2. Prompt a user for an index number to find the character at that index
// 3. Use bracket notation to access the character
// 4. Print out the character

const input = require('readline-sync');

let word = input.question("Enter a word: ");

console.log("Your word is " + word);

let charIndex = input.questionInt("Give a number that is between 0 and " + (word.length - 1) + ":  ");

console.log("Character chosen is:  " + word[charIndex]);
