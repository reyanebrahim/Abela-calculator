// 1. Team Data (Update these with your real names)
const members = [
    { name: "Abel Mesganaw", roll: "6" },
    { name: "Fenet Lessanu", roll: "26" },
    { name: "Abdurezak Redwan", roll: "2" },
    { name: "Lidya Tewodros", roll: "35" },
    { name: "Firaol Gezu", roll: "29" },
    { name: "Biruk Mulugeta", roll: "17" },
    { name: "Kidist Mengistu", roll: "32" },
    { name: "Emran Hussen", roll: "22" },
    { name: "Netan Atinafu", roll: "47" },
    { name: "Esete Alemayew", roll: "24" },
    { name: "Mulugeta Abebaw", roll: "44" },
    { name: "Eyerus Shewangezaw", roll: "25" },
];

// Populate Team List
const listContainer = document.getElementById('member-list');
members.forEach(m => {
    let li = document.createElement('li');
    li.innerHTML = `Name: </strong>${m.name}  <strong>${m.roll}`;
    listContainer.appendChild(li);
});

function toggleTeam() {
    document.getElementById('team-panel').classList.toggle('active');
}

// 2. Calculator Logic
const display = document.getElementById('display');

function appendToDisplay(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = '';
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculateResult() {
    try {
        // eval handles the string calculation
        display.value = eval(display.value);
    } catch (e) {
        display.value = "Error";
    }
}

function calculateSci(func) {
    let val = parseFloat(display.value);
    if (isNaN(val) && func !== 'fact') return;

    switch(func) {
        case 'sin': display.value = Math.sin(val * Math.PI / 180).toFixed(6); break;
        case 'cos': display.value = Math.cos(val * Math.PI / 180).toFixed(6); break;
        case 'tan': display.value = Math.tan(val * Math.PI / 180).toFixed(6); break;
        case 'log': display.value = Math.log10(val).toFixed(6); break;
        case 'ln':  display.value = Math.log(val).toFixed(6); break;
        case 'sqrt': display.value = Math.sqrt(val).toFixed(6); break;
        case 'fact': display.value = factorial(parseInt(val)); break;
    }
}

function factorial(n) {
    if (n < 0) return "Error";
    if (n === 0 || n === 1) return 1;
    let res = 1;
    for (let i = 2; i <= n; i++) res *= i;
    return res;
}