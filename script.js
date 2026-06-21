// ============================================
// PREMIUM COUNTER APP - JavaScript Logic
// ============================================

// State variables
let count = 0;
let totalClicks = 0;
let stepSize = 1;

// DOM Elements
const display = document.getElementById('display');
const increaseBtn = document.getElementById('increaseBtn');
const decreaseBtn = document.getElementById('decreaseBtn');
const resetBtn = document.getElementById('resetBtn');
const totalClicksEl = document.getElementById('totalClicks');
const stepSizeEl = document.getElementById('stepSize');
const progressFill = document.getElementById('progressFill');
const actionChips = document.querySelectorAll('.action-chip');

// Update the display with animation
function updateDisplay() {
    // Add scale animation
    display.style.transform = 'scale(1.1)';
    setTimeout(() => {
        display.style.transform = 'scale(1)';
    }, 150);
    
    // Update the number
    display.textContent = count;
    
    // Update stats
    totalClicksEl.textContent = totalClicks;
    
    // Update progress bar (visual representation of count)
    const maxAbs = 50; // Max absolute value for progress bar
    const percentage = Math.min(Math.abs(count) / maxAbs * 100, 100);
    progressFill.style.width = percentage + '%';
    
    // Change progress bar color based on value
    if (count > 0) {
        progressFill.style.background = 'var(--gradient-success)';
    } else if (count < 0) {
        progressFill.style.background = 'var(--gradient-danger)';
    } else {
        progressFill.style.background = 'var(--gradient-1)';
    }
}

// Increase counter
increaseBtn.addEventListener('click', () => {
    count += stepSize;
    totalClicks++;
    updateDisplay();
    animateButton(increaseBtn);
});

// Decrease counter
decreaseBtn.addEventListener('click', () => {
    count -= stepSize;
    totalClicks++;
    updateDisplay();
    animateButton(decreaseBtn);
});

// Reset counter
resetBtn.addEventListener('click', () => {
    count = 0;
    totalClicks = 0;
    stepSize = 1;
    stepSizeEl.textContent = stepSize;
    updateDisplay();
    animateButton(resetBtn);
    
    // Remove active state from all chips
    actionChips.forEach(chip => chip.classList.remove('active'));
    document.querySelector('[data-value="+1"]').classList.add('active');
});

// Quick action chips
actionChips.forEach(chip => {
    chip.addEventListener('click', () => {
        const value = parseInt(chip.dataset.value);
        
        // Update step size
        stepSize = Math.abs(value);
        stepSizeEl.textContent = stepSize;
        
        // Apply the value
        count += value;
        totalClicks++;
        updateDisplay();
        
        // Update active state
        actionChips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        
        // Animate chip
        chip.style.transform = 'scale(0.9)';
        setTimeout(() => {
            chip.style.transform = '';
        }, 150);
    });
});

// Button animation
function animateButton(button) {
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
        button.style.transform = '';
    }, 150);
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    switch(e.key) {
        case 'ArrowUp':
        case '+':
            e.preventDefault();
            count += stepSize;
            totalClicks++;
            updateDisplay();
            animateButton(increaseBtn);
            break;
        case 'ArrowDown':
        case '-':
            e.preventDefault();
            count -= stepSize;
            totalClicks++;
            updateDisplay();
            animateButton(decreaseBtn);
            break;
        case 'r':
        case 'R':
            if (!e.ctrlKey && !e.metaKey) {
                e.preventDefault();
                count = 0;
                totalClicks = 0;
                updateDisplay();
                animateButton(resetBtn);
            }
            break;
        case '0':
            e.preventDefault();
            count = 0;
            totalClicks = 0;
            updateDisplay();
            animateButton(resetBtn);
            break;
    }
});

// Set initial active chip
document.querySelector('[data-value="+1"]').classList.add('active');

// Initialize
updateDisplay();

// Add active style for chips
const style = document.createElement('style');
style.textContent = `
    .action-chip.active {
        background: rgba(108, 92, 231, 0.2) !important;
        border-color: var(--border-glow) !important;
        color: var(--accent-secondary) !important;
    }
`;
document.head.appendChild(style);