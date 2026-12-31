
// PINDAH HALAMAN
function showPage(pageId) {
    const pages = document.querySelectorAll('.page');

    pages.forEach(function(page) {
        page.classList.remove('active');
    });

    document.getElementById(pageId).classList.add('active');

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}


// CEK PASSWORD
function checkPassword() {
    const passwordInput = document.getElementById('passwordInput');
    const passwordError = document.getElementById('passwordError');

    const correctPassword = '211023';
    const userPassword = passwordInput.value;

    if (userPassword === correctPassword) {
        passwordError.textContent = '';
        passwordInput.value = '';

        showPage('opening');
    } else {
        passwordError.textContent = 'hmm, coba inget-inget lagi yaa ♡';
        passwordInput.value = '';
    }
}


// TEKAN ENTER UNTUK PASSWORD
document.getElementById('passwordInput').addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        checkPassword();
    }
});


// ANIMASI HATI
function createHeart() {
    const heartsContainer = document.getElementById('hearts');

    const heart = document.createElement('span');

    heart.classList.add('heart');
    heart.innerHTML = '♡';

    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (12 + Math.random() * 20) + 'px';
    heart.style.animationDuration = (5 + Math.random() * 5) + 's';

    heartsContainer.appendChild(heart);

    setTimeout(function() {
        heart.remove();
    }, 10000);
}

setInterval(createHeart, 700);
