const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const questionSection = document.getElementById('question-section');
const successSection = document.getElementById('success-section');

// --- 1. The Runaway No Button Logic ---
const moveButton = () => {
    const padding = 50;
    const maxX = window.innerWidth - noBtn.offsetWidth - padding;
    const maxY = window.innerHeight - noBtn.offsetHeight - padding;

    const randomX = Math.max(padding, Math.floor(Math.random() * maxX));
    const randomY = Math.max(padding, Math.floor(Math.random() * maxY));

    noBtn.style.position = 'fixed';
    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;
    noBtn.style.zIndex = '1000';
};

noBtn.addEventListener('mouseover', moveButton);
noBtn.addEventListener('touchstart', (e) => { 
    e.preventDefault(); 
    moveButton(); 
});

// --- 2. Handle Yes Click ---
yesBtn.addEventListener('click', () => {
    // Switch views with a smooth fade
    questionSection.classList.add('hidden');
    successSection.classList.remove('hidden');
    setTimeout(() => {
        successSection.classList.add('opacity-100');
    }, 50);
    
    // Start Heart Animation
    startHeartRain();

    // BACKGROUND EMAIL (No mailto errors!)
    // Replace 'YOUR_FORMSPREE_ID' with your real ID from Formspree.io
    fetch("https://formspree.io/f/xreazwvl", {
        method: "POST",
        body: JSON.stringify({
            message: "Success! She said YES to being your Valentine!",
            time: new Date().toLocaleString()
        }),
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    }).catch(err => console.log("Email background error:", err));
});

// --- 3. Heart Animation Function ---
function startHeartRain() {
    const container = document.getElementById('heart-container');
    const colors = ['#f472b6', '#fb7185', '#fce7f3', '#f43f5e'];

    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.color = colors[Math.floor(Math.random() * colors.length)];
        heart.style.animationDuration = Math.random() * 2 + 3 + 's';
        container.appendChild(heart);
        
        // Remove heart from DOM after it falls to keep performance high
        setTimeout(() => heart.remove(), 5000);
    }, 200);
}