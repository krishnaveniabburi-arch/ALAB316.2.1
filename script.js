// Exercise Grid 1to 100
// 1 Select the #grid-container element from the DOM and store it in a variable.
const gridcontainer = document.querySelector('#grid-container');
// declaring documentfragment to make DOM 



// 2 Write a loop that executes exactly 100 times (iterating from 1 to 100)
for ( let i = 1; i <= 100; i++) {
    // 3 inside the loop, dynamically create a new <div> element for each iteration
     const boxelement = document.createElement('div');

     // 4 Add the CSS class box to each newly created <div>
     boxelement.classList.add('box');
     // 5 Set the text inside the box to display its corresponding number (1 through 100)
     boxelement.textContent = i ;
     gridcontainer.appendChild(boxelement); // Append each finished box into the #grid-container.

}

// //secret number--ALAB 316.2.1-part1,part2,part3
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

// --Part4 
// we did discussed with team and sharee our logics and work with our team members 

