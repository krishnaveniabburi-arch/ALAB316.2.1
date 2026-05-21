// Select the #grid-container element from the DOM and store it in a variable.
const gridcontainer = document.querySelector('#grid-container');
// declaring documentfragment to make DOM 



// Write a loop that executes exactly 100 times (iterating from 1 to 100)
for ( let i = 1; i <= 100; i++) {
    // inside the loop, dynamically create a new <div> element for each iteration
     const boxelement = document.createElement('div');

     // Add the CSS class box to each newly created <div>
     boxelement.classList.add('box');
     // Set the text inside the box to display its corresponding number (1 through 100)
     boxelement.textContent = i ;
     gridcontainer.appendChild(boxelement);
}

// //secret number
let secretNumber = Math.floor(Math.random() * 100) + 1;

//prompt set up
let userInput = prompt("Guess the number");

for (let i = 0; i < 10; i++) {

if (i == 10) {
alert("You lose")
break;
}
else if (secretNumber == userInput) {
alert("You Win")
break;
    }

else if (secretNumber > userInput) {
userInput = prompt(`Try again, it's higher than ${userInput} you have ${10 - i} tries left`)

} else if (secretNumber < userInput) {
userInput = prompt(`Try again, it's lower than ${userInput} you have ${10 - i} tries left`)
}
}
