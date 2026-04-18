var lastLetter;

const display = document.getElementById("text")

function addText(letter) {
    if (!letter) {
        return;
    }

    if (
        (lastLetter === "+" || lastLetter === "-" || lastLetter === "*" || lastLetter === "/") 
        && 
        (letter === "+" || letter === "-" || letter === "*" || letter === "/")
    ) {
        return; 
    }


    display.value += letter
    lastLetter = letter
}

function deleteLast() {
    display.value = display.value.slice(0, -1)
}

function clearDisplay() {
    display.value = ""
}

function calculate() {
    try {
        const evaluation = eval(display.value)
        if (isNaN(evaluation)) {
            display.value = "Not A number!";
        }else {
            display.value = evaluation
        }
    }
    catch(error){
        display.value = "Error"
    }
}