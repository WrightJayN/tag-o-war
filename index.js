let mouseArea = document.getElementById('mousearea');
let output = document.getElementById("output");
let counter = 0;

function increment (){
    counter += 1;
    output.innerHTML = counter;
    if(counter >= 10){
        alert("Player 1 (KB) won");
        counter = 0;
        output.innerHTML = 0;
    }
}
function decrement (){
    counter -= 1;
    output.innerHTML = counter;
    if(counter <= -10){
        alert("Player 2 (MOUSE) won");
        counter = 0;
        output.innerHTML = 0;
    }
}

window.addEventListener('keyup', (event) => {
    if(event.key == 's' ){
        increment();
    } 
});
window.addEventListener('keyup', (event) => {
    if(event.key == 'k' ){
        decrement();
    } 
});