// ganti password di sini (default: tanggal dari file awalmu)
const SECRET_PIN = '211023';

const WRONG_PIN_MSGS = [
    'yahh salah sayangg, coba inget lagi yaa 💙',
    'masa lupa tanggal kita sendiri sih sayangg 😭',
    'hint dikit: tahun 2023 yaa sayangg 💙'
];

let wrongCount = 0;
let enteredPin = '';
let isChecking = false;

function updatePinDots() {
    const dots = document.querySelectorAll('#pinDots .dot');
    dots.forEach(function (dot, i) {
        dot.classList.toggle('filled', i < enteredPin.length);
    });
}

function resetPin() {
    enteredPin = '';
    wrongCount = 0;
    updatePinDots();
    const msg = document.getElementById('pinMsg');
    if (msg) msg.textContent = '';
}

function pushDigit(digit) {
    if (isChecking || enteredPin.length >= SECRET_PIN.length) return;

    const msg = document.getElementById('pinMsg');
    if (msg) msg.textContent = '';

    enteredPin += digit;
    updatePinDots();

    if (enteredPin.length === SECRET_PIN.length) {
        checkPin();
    }
}

function checkPin() {
    const msg = document.getElementById('pinMsg');
    const pinCard = document.querySelector('.pin-card');
    isChecking = true;

    if (enteredPin === SECRET_PIN) {
        setTimeout(function () {
            isChecking = false;
            showPage('page-open');
            spawnBurst(26);
        }, 260);
    } else {
        if (msg) {
            msg.textContent = WRONG_PIN_MSGS[wrongCount % WRONG_PIN_MSGS.length];
            wrongCount++;
        }
        if (pinCard) {
            pinCard.classList.remove('shake');
            void pinCard.offsetWidth;
            pinCard.classList.add('shake');
        }
        setTimeout(function () {
            enteredPin = '';
            updatePinDots();
            isChecking = false;
        }, 550);
    }
}

function initPassword() {
    const keypad = document.getElementById('keypad');
    const btnClear = document.getElementById('btnClear');
    const btnBack = document.getElementById('btnBack');

    if (keypad) {
        keypad.addEventListener('click', function (e) {
            const btn = e.target.closest('[data-num]');
            if (!btn) return;
            pushDigit(btn.dataset.num);
        });
    }

    if (btnClear) {
        btnClear.addEventListener('click', function () {
            if (isChecking) return;
            enteredPin = '';
            updatePinDots();
        });
    }

    if (btnBack) {
        btnBack.addEventListener('click', function () {
            if (isChecking) return;
            enteredPin = enteredPin.slice(0, -1);
            updatePinDots();
        });
    }

    // biar bisa ketik angka lewat keyboard juga
    document.addEventListener('keydown', function (e) {
        const pinPage = document.getElementById('page-pin');
        if (!pinPage || !pinPage.classList.contains('active')) return;

        if (/^\d$/.test(e.key)) {
            pushDigit(e.key);
        } else if (e.key === 'Backspace') {
            if (!isChecking) {
                enteredPin = enteredPin.slice(0, -1);
                updatePinDots();
            }
        } else if (e.key === 'Escape') {
            if (!isChecking) {
                enteredPin = '';
                updatePinDots();
            }
        }
    });
}
