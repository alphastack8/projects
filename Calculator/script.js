let screen = document.getElementById('screen');

function appendValue(value) {
    screen.value += value;
}

function clearScreen() {
    screen.value = '';
}

function deleteLast() {
    screen.value = screen.value.slice(0, -1);
}

function calculate() {
    try {
        // eval() function simple calculations ke liye best hai
        screen.value = eval(screen.value);
    } catch (error) {
        alert("Invalid Input");
        clearScreen();
    }
}