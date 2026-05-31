document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const letterSlots = Array.from(document.querySelectorAll('.letter-slot'));
    const revealBtn = document.getElementById('reveal-btn');
    const resetBtn = document.getElementById('reset-btn');
    const progressBar = document.getElementById('progress-bar');
    const progressText = document.getElementById('progress-text');
    const gameCard = document.querySelector('.game-card');

    let currentStep = 0;
    const totalLetters = letterSlots.length;

    // Initialize progress display
    updateProgress();
    highlightNextSlot();

    // Reveal Button click event
    revealBtn.addEventListener('click', () => {
        if (currentStep < totalLetters) {
            revealLetter(currentStep);
            currentStep++;
            updateProgress();
            
            if (currentStep === totalLetters) {
                handleCompletion();
            } else {
                highlightNextSlot();
            }
        }
    });

    // Reset Button click event
    resetBtn.addEventListener('click', () => {
        if (resetBtn.classList.contains('active')) {
            resetGame();
        }
    });

    /**
     * Reveals a letter slot at the specified index
     * @param {number} index 
     */
    function revealLetter(index) {
        const slot = letterSlots[index];
        slot.textContent = slot.getAttribute('data-char');
        slot.classList.add('revealed');
        slot.classList.remove('next-reveal');
    }

    /**
     * Adds a subtle indicator to the next slot to be revealed
     */
    function highlightNextSlot() {
        // Clean previous highlights
        letterSlots.forEach(slot => slot.classList.remove('next-reveal'));
        
        if (currentStep < totalLetters) {
            letterSlots[currentStep].classList.add('next-reveal');
        }
    }

    /**
     * Updates the progress bar and description text
     */
    function updateProgress() {
        const percentage = (currentStep / totalLetters) * 100;
        progressBar.style.width = `${percentage}%`;
        progressText.textContent = `${currentStep} of ${totalLetters} letters revealed`;
    }

    /**
     * Handles completion effects (confetti, button toggles, card border animation)
     */
    function handleCompletion() {
        revealBtn.disabled = true;
        revealBtn.style.opacity = '0.5';
        revealBtn.style.pointerEvents = 'none';
        
        resetBtn.classList.add('active');
        gameCard.classList.add('completed');
        
        // Celebratory double-burst confetti
        triggerConfettiCelebration();
    }

    /**
     * Triggers canvas confetti celebration
     */
    function triggerConfettiCelebration() {
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        const interval = setInterval(function() {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            
            // Confetti from left side
            confetti(Object.assign({}, defaults, { 
                particleCount, 
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } 
            }));
            
            // Confetti from right side
            confetti(Object.assign({}, defaults, { 
                particleCount, 
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } 
            }));
        }, 250);
    }

    /**
     * Resets the game to initial state
     */
    function resetGame() {
        currentStep = 0;
        
        // Reset slot contents and styles
        letterSlots.forEach(slot => {
            slot.textContent = '';
            slot.classList.remove('revealed');
            slot.classList.remove('next-reveal');
        });
        
        // Reset card state
        gameCard.classList.remove('completed');
        
        // Reset controls
        revealBtn.disabled = false;
        revealBtn.style.opacity = '1';
        revealBtn.style.pointerEvents = 'auto';
        
        resetBtn.classList.remove('active');
        
        // Reset progress bar
        updateProgress();
        highlightNextSlot();
    }
});
