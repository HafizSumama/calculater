function appendValue (value){
    document.getElementById("display").value += value;
}
function clearDisplay (){
    document.getElementById("display").value = ""
}
function deleteLast (){
    document.getElementById("display");
    display.value = display.value.slice(0,-1)
}
function calculateResult (){
    try{
        document.getElementById("display")
        display.value = eval(display.value)
    }catch {
    alert("Invalid Expression");
    }
}