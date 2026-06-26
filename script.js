// L-joumal li ghadi ybano f-test
const paragraphs = [
    "The quick brown fox jumps over the lazy dog.",
    "Artificial intelligence is shaping the future of technology and human innovation.",
    "Coding is not just about writing lines of code, it is about solving complex problems.",
    "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    "Web development involves frontend design, backend logic, and database management."
];

let timeLeft = 60;
let timer = null;
let isTyping = false;
let errors = 0;
let totalTyped = 0;

const textDisplay = document.getElementById('textDisplay');
const inputField = document.getElementById('inputField');
const timerEl = document.getElementById('timer');
const wpmEl = document.getElementById('wpm');
const errorsEl = document.getElementById('errors');
const accuracyEl = document.getElementById('accuracy');
const restartBtn = document.getElementById('restartBtn');

// Initialisation
function initTest() {
    // khtar jomla 3achwa2iya
    const randomIdx = Math.floor(Math.random() * paragraphs.length);
    textDisplay.innerHTML = '';
    
    // nfar9o l-jomla l hrouf bach ntrakiwhom bullet bullet
    paragraphs[randomIdx].split('').forEach(char => {
        const span = document.createElement('span');
        span.innerText = char;
        textDisplay.appendChild(span);
    });
    
    textDisplay.querySelectorAll('span')[0].classList.add('current');
    
    // Reset variables
    inputField.value = '';
    timeLeft = 60;
    errors = 0;
    totalTyped = 0;
    isTyping = false;
    clearInterval(timer);
    
    timerEl.innerText = timeLeft;
    wpmEl.innerText = 0;
    errorsEl.innerText = 0;
    accuracyEl.innerText = 100;
    inputField.disabled = false;
    inputField.focus();
}

// Logic dyal l-kitaba
inputField.addEventListener('input', () => {
    const characters = textDisplay.querySelectorAll('span');
    const typedText = inputField.value.split('');
    
    if (!isTyping) {
        isTyping = true;
        startTimer();
    }

    errors = 0;
    totalTyped = typedText.length;

    characters.forEach((span, index) => {
        const typedChar = typedText[index];
        
        // Ila ba9i mawslich l had l-harf
        if (typedChar == null) {
            span.className = '';
            if(index === typedText.length) span.classList.add('current');
        } 
        // Ila ktabha s7i7a
        else if (typedChar === span.innerText) {
            span.className = 'correct';
        } 
        // Ila ktabha ghalta
        else {
            span.className = 'incorrect';
            errors++;
        }
    });

    // Hissab l-ihsa2iyat
    errorsEl.innerText = errors;
    
    let acc = totalTyped > 0 ? Math.round(((totalTyped - errors) / totalTyped) * 100) : 100;
    accuracyEl.innerText = acc < 0 ? 0 : acc;

    // Ila kmel l-jomla 9bel l-wa9t
    if (typedText.length >= characters.length) {
        clearInterval(timer);
        inputField.disabled = true;
        calculateWPM();
    }
});

// Timer Function
function startTimer() {
    timer = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            timerEl.innerText = timeLeft;
            calculateWPM();
        } else {
            clearInterval(timer);
            inputField.disabled = true;
        }
    }, 1000);
}

// Hissab WPM (Words Per Minute)
function calculateWPM() {
    let timeElapsed = 60 - timeLeft;
    if (timeElapsed === 0) timeElapsed = 1; // avoid division by 0
    
    // L-mo3addal l-3alami l-kalima fih 5 dyal l-hrouf
    let wpm = Math.round(((totalTyped / 5) / timeElapsed) * 60);
    wpmEl.innerText = wpm < 0 || !wpm || wpm === Infinity ? 0 : wpm;
}

// Event listeners
restartBtn.addEventListener('click', initTest);

// Bda l-khidma l-mara l-oula
initTest();