// comparison operators
// console.log("67">9);

let num_input = document.getElementById('xyz');
let answer= document.getElementById('abcd');
let main= document.getElementById('main')

function checknum() {
    if (Number(num_input.value) == "") {
        answer.innerText="Number is required";
        answer.style.color='rgba(245, 76, 76, 0.877)';
        main.style.backgroundColor='white';
    }
    else if (Number(num_input.value) % 2 === 0) {
        answer.innerText="The given number is even!";
        answer.style.color='rgb(160, 228, 128)';
        main.style.backgroundColor='rgb(48, 102, 27)';
    }
    else {
        answer.innerText="The given number is odd!";
        answer.style.color='rgb(75, 196, 233)';
        main.style.backgroundColor='rgb(36, 97, 116)';
    }
}
