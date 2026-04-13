// CALCULATOR PROGRAM 


const display = document.getElementById("display");

function appendToDisplay(input){
display.value += input;
}

function clearDisplay(){
    display.value = "";

}

function calculate(){
    try{
        display.value = eval(display.value);
    }
    catch(error){
        display.value = "Error"
    }
}

for (let i=0; i>5; i++) {
    console.log('Hello World!')
}

