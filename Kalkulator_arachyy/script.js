const calculatorScreen = document.querySelector('.calculator-screen');
const keys = document.querySelector('.calculator-keys');

// Variabel untuk menyimpan data perhitungan
let currentValue = '0';
let previousValue = '';
let operator = '';
let resetScreen = false;

// Fungsi untuk memperbarui layar
function updateScreen() {
    calculatorScreen.value = currentValue;
}

// Fungsi untuk menangani tombol angka
function handleNumber(keyValue) {
    if (currentValue === '0' || resetScreen) {
        currentValue = keyValue;
        resetScreen = false;
    } else {
        currentValue += keyValue;
    }
    updateScreen();
}

// Fungsi untuk menangani operator
function handleOperator(keyValue) {
    if (operator !== '' && !resetScreen) {
        calculate(); // Hitung dulu jika ada operator sebelumnya
    }
    previousValue = currentValue;
    operator = keyValue;
    resetScreen = true;
}

// Fungsi untuk menghitung
function calculate() {
    let result = '';
    const prev = parseFloat(previousValue);
    const curr = parseFloat(currentValue);

    // Cek jika input bukan angka
    if (isNaN(prev) || isNaN(curr)) return;

    // Logika perhitungan
    switch(operator) {
        case '+':
            result = prev + curr;
            break;
        case '-':
            result = prev - curr;
            break;
        case '*':
            result = prev * curr;
            break;
        case '/':
            // Hindari pembagian dengan nol
            result = curr !== 0 ? prev / curr : 'Error';
            break;
        default:
            return;
    }

    // Simpan hasil ke currentValue
    currentValue = result.toString();
    operator = '';
    previousValue = '';
    resetScreen = true;
    updateScreen();
}

// Fungsi untuk tombol AC (hapus semua)
function handleClear() {
    currentValue = '0';
    previousValue = '';
    operator = '';
    resetScreen = false;
    updateScreen();
}

// Fungsi untuk tombol desimal
function handleDecimal() {
    if (!currentValue.includes('.')) {
        currentValue += '.';
        updateScreen();
    }
}

// Event listener untuk semua tombol
keys.addEventListener('click', (e) => {
    const target = e.target;
    const keyValue = target.value;

    if (!target.matches('button')) return; // Hanya tanggapi jika tombol

    // Cek jenis tombol
    if (target.classList.contains('operator')) {
        handleOperator(keyValue);
    } else if (target.classList.contains('equal-sign')) {
        calculate();
    } else if (target.classList.contains('all-clear')) {
        handleClear();
    } else if (target.classList.contains('decimal')) {
        handleDecimal();
    } else {
        handleNumber(keyValue);
    }
});