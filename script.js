// Variables globales du jeu
let randomNumber = 0;
let attempts = 0; // Compteur de tentatives

// Éléments du DOM - Menu
const linkGame = document.getElementById('link-game');
const linkRules = document.getElementById('link-rules');
const gameSection = document.getElementById('game-section');
const rulesSection = document.getElementById('rules-section');

// Éléments du DOM - Jeu
const btnStart = document.getElementById('btn-start');
const gameZone = document.getElementById('game-zone');
const userInput = document.getElementById('user-input');
const btnValidate = document.getElementById('btn-validate');
const resultMessage = document.getElementById('result-message');
const attemptsCount = document.getElementById('attempts-count');

// --- GESTION NAVIGATION (MENU) ---
linkGame.addEventListener('click', (e) => {
    e.preventDefault();
    switchTab(linkGame, gameSection, linkRules, rulesSection);
});

linkRules.addEventListener('click', (e) => {
    e.preventDefault();
    switchTab(linkRules, rulesSection, linkGame, gameSection);
});

function switchTab(activeLink, activeSection, inactiveLink, inactiveSection) {
    activeLink.classList.add('active');
    inactiveLink.classList.remove('active');
    activeSection.classList.remove('hidden');
    inactiveSection.classList.add('hidden');
}

// --- LOGIQUE DU JEU ---

// Lancement du jeu
btnStart.addEventListener('click', () => {
    // Génère un nombre entre 1 et 100
    randomNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0; // Réinitialisation des tentatives
    
    // Reset de l'interface
    userInput.value = '';
    resultMessage.className = ''; 
    resultMessage.innerHTML = '';
    
    attemptsCount.innerHTML = '';
    attemptsCount.classList.add('hidden');
    
    // Affichage de la zone de saisie
    gameZone.classList.remove('hidden');
    btnStart.textContent = "Recommencer le jeu";
    userInput.focus();
});

// Validation de la saisie
btnValidate.addEventListener('click', checkGuess);

userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        checkGuess();
    }
});

function checkGuess() {
    const userGuess = parseInt(userInput.value);

    // Vérification si la saisie est valide (On ne compte pas la tentative si c'est vide ou faux)
    if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
        triggerResultAnimation("Veuillez entrer un nombre valide entre 1 et 100.", "result-wrong");
        return;
    }

    // Incrémentation du compteur
    attempts++;
    updateAttemptsDisplay();

    // Réinitialisation forcée de l'animation de résultat
    resultMessage.style.animation = 'none';
    resultMessage.offsetHeight; 
    resultMessage.style.animation = null; 

    // Comparaison
    if (userGuess > randomNumber) {
        triggerResultAnimation(`➔ Le nombre secret est plus PETIT que ${userGuess} !`, "result-wrong");
    } else if (userGuess < randomNumber) {
        triggerResultAnimation(`➔ Le nombre secret est plus GRAND que ${userGuess} !`, "result-wrong");
    } else {
        triggerResultAnimation(`🎉 Bravo ! C'est correct, le nombre était bien ${randomNumber} !`, "result-correct");
        attemptsCount.innerHTML = `🏆 Gagné en <strong>${attempts}</strong> ${attempts > 1 ? 'tentatives' : 'tentative'} !`;
    }
}

// Fonction pour appliquer le style et l'animation du résultat
function triggerResultAnimation(text, className) {
    resultMessage.innerHTML = text;
    resultMessage.className = className; 
}

// Fonction pour mettre à jour et animer le compteur de tentatives
function updateAttemptsDisplay() {
    attemptsCount.classList.remove('hidden');
    attemptsCount.innerHTML = `Nombre de tentatives : <strong>${attempts}</strong>`;
    
    // Force le rechargement de l'animation de pulsation du badge
    attemptsCount.classList.remove('pulse');
    attemptsCount.offsetHeight; 
    attemptsCount.classList.add('pulse');
}