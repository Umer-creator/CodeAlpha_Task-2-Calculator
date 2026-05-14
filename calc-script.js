// 1. Sab se pehle screen (input field) ko select karte hain
const display = document.getElementById("display");

// 2. Jab user kisi NUMBER (0-9) par click kare
function appendNumber(number) {
    // Agar screen par pehle se sirf 0 likha ho ya khali ho, to naya number daal do
    if (display.value === "0") {
        display.value = number;
    } else {
        display.value = display.value + number; // Pehle se maujood number ke sath jor do
    }
}

// 3. Jab user kisi OPERATOR (+, -, *, /) par click kare
function appendOperator(operator) {
    // Hum check karenge ke aakhri lafzi character koi operator to nahi hai
    // Taake user lagatar do operators (++ ya *-) na likh sakay
    const lastChar = display.value.slice(-1);
    if (lastChar === '+' || lastChar === '-' || lastChar === '*' || lastChar === '/') {
        // Agar aakhri character pehle se operator hai, to usay naye wale se badal do
        display.value = display.value.slice(0, -1) + operator;
    } else if (display.value !== "") {
        display.value = display.value + operator;
    }
}

// 4. "C" (Clear) button ke liye function
function clearDisplay() {
    display.value = ""; // Screen bilkul khali kar do
}

// 5. Asli calculation karne wala function (Jab "=" par click ho)
function calculateResult() {
    try {
        // JavaScript ka ek jadooi function hota hai "eval()"
        // Yeh string mein likhi hui math (jaise "7+5*2") ko khud hi solve kar deta hai
        if (display.value !== "") {
            display.value = eval(display.value);
        }
    } catch (error) {
        // Agar user ne koi galat math likh di ho (jaise "7++") to error dikhao
        display.value = "Error";
    }
}