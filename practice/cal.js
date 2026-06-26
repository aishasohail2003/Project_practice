const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
const clear = document.getElementById("clear");
const equalBtn = document.getElementById("equals");



buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const value = btn.getAttribute("data-value"); //7
        display.value += value; //display.value = display.value + value
    })
})

// clear button Event

clear.addEventListener('click',()=>{
    display.value = '';
})

//Equal Button Event
equalBtn.addEventListener('click',()=>{
    try{
        display.value = eval(display.value);
    }
    catch(error){
        display.value = 'Error';

    }
    
})