// Get display element
const display = document.getElementById("display");



//   Append numbers or operators to the display

function appendValue(value){
    display.value += value;
}

// Clear all input

function clearAll(){
    display.value = "";
}

// clear only one input

function ClearOne(){
    if (display.value.length > 0) {
        display.value = display.value.slice(0, -1);
    }
}

// Calculate the result

function calResult(){
    try{

        // Do nothing if empty
        if (display.value.trim() === "") return;

        // Convert % to division
        let expression = display.value.replace(/%/g, "/100");

        // Evaluate
        let result = eval(expression);

        // Handle division by zero or invalid results
        if (!isFinite(result)){
            display.value = "Error";
            return;
        }

        display.value = result;
    } catch (e){
        display.value = "Error";
    }
}
