// Calculator State
let currentNumber = '0';
let previousNumber = '';
let operation = null;
let shouldResetScreen = false;
let isDegrees = true;

// DOM Elements
const expressionDisplay = document.getElementById('expression');
const resultDisplay = document.getElementById('result');
const themeBtn = document.getElementById('themeBtn');

// Theme Management
function initTheme() {
    const savedTheme = localStorage.getItem('calculatorTheme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
    } else {
        // Check system preference
        if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
            document.documentElement.setAttribute('data-theme', 'dark');
        }
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('calculatorTheme', newTheme);
    
    // Add animation
    const calculator = document.querySelector('.calculator');
    calculator.classList.add('theme-switching');
    setTimeout(() => {
        calculator.classList.remove('theme-switching');
    }, 500);
}

// Display Functions
function updateDisplay() {
    resultDisplay.textContent = formatNumber(currentNumber);
    
    if (operation) {
        const opSymbol = getOperationSymbol(operation);
        expressionDisplay.textContent = `${formatNumber(previousNumber)} ${opSymbol}`;
    } else {
        expressionDisplay.textContent = '';
    }
}

function formatNumber(num) {
    if (num === '' || num === 'Error') return num;
    
    const number = parseFloat(num);
    if (isNaN(number)) return num;
    
    // Format with commas for large numbers
    if (Math.abs(number) >= 1000000 || (Math.abs(number) < 0.0001 && number !== 0)) {
        return number.toExponential(6);
    }
    
    // Handle decimal places
    if (num.includes('.')) {
        const parts = num.split('.');
        const integerPart = parseFloat(parts[0]).toLocaleString('en-US');
        return `${integerPart}.${parts[1]}`;
    }
    
    return number.toLocaleString('en-US', { maximumFractionDigits: 10 });
}

function getOperationSymbol(op) {
    switch (op) {
        case 'add': return '+';
        case 'subtract': return '−';
        case 'multiply': return '×';
        case 'divide': return '÷';
        case 'percent': return '%';
        default: return '';
    }
}

// Calculator Functions
function appendNumber(number) {
    if (currentNumber === '0' || shouldResetScreen) {
        currentNumber = number.toString();
        shouldResetScreen = false;
    } else {
        if (currentNumber.replace('.', '').length < 15) {
            currentNumber += number.toString();
        }
    }
    updateDisplay();
}

function appendDecimal() {
    if (shouldResetScreen) {
        currentNumber = '0.';
        shouldResetScreen = false;
    } else if (!currentNumber.includes('.')) {
        currentNumber += '.';
    }
    updateDisplay();
}

function setOperation(op) {
    if (operation !== null && !shouldResetScreen) {
        calculate();
    }
    
    previousNumber = currentNumber;
    operation = op;
    shouldResetScreen = true;
    updateDisplay();
}

function calculate() {
    if (operation === null || shouldResetScreen) return;
    
    const prev = parseFloat(previousNumber);
    const current = parseFloat(currentNumber);
    
    if (isNaN(prev) || isNaN(current)) return;
    
    let result;
    switch (operation) {
        case 'add':
            result = prev + current;
            break;
        case 'subtract':
            result = prev - current;
            break;
        case 'multiply':
            result = prev * current;
            break;
        case 'divide':
            if (current === 0) {
                currentNumber = 'Error';
                operation = null;
                previousNumber = '';
                updateDisplay();
                return;
            }
            result = prev / current;
            break;
        case 'percent':
            result = (prev * current) / 100;
            break;
        default:
            return;
    }
    
    // Handle floating point precision
    result = Math.round(result * 1000000000000) / 1000000000000;
    
    currentNumber = result.toString();
    operation = null;
    previousNumber = '';
    shouldResetScreen = true;
    updateDisplay();
}

function clearAll() {
    currentNumber = '0';
    previousNumber = '';
    operation = null;
    shouldResetScreen = false;
    updateDisplay();
}

function negate() {
    if (currentNumber === '0' || currentNumber === 'Error') return;
    
    if (currentNumber.startsWith('-')) {
        currentNumber = currentNumber.slice(1);
    } else {
        currentNumber = '-' + currentNumber;
    }
    updateDisplay();
}

function percentage() {
    if (currentNumber === '0' || currentNumber === 'Error') return;
    
    const num = parseFloat(currentNumber);
    currentNumber = (num / 100).toString();
    updateDisplay();
}

// Scientific Functions
function toRadians(degrees) {
    return degrees * (Math.PI / 180);
}

function toDegrees(radians) {
    return radians * (180 / Math.PI);
}

function calculateSin() {
    if (currentNumber === 'Error') return;
    
    const num = parseFloat(currentNumber);
    let result;
    
    if (isDegrees) {
        result = Math.sin(toRadians(num));
    } else {
        result = Math.sin(num);
    }
    
    result = Math.round(result * 1000000000000) / 1000000000000;
    currentNumber = result.toString();
    shouldResetScreen = true;
    updateDisplay();
}

function calculateCos() {
    if (currentNumber === 'Error') return;
    
    const num = parseFloat(currentNumber);
    let result;
    
    if (isDegrees) {
        result = Math.cos(toRadians(num));
    } else {
        result = Math.cos(num);
    }
    
    result = Math.round(result * 1000000000000) / 1000000000000;
    currentNumber = result.toString();
    shouldResetScreen = true;
    updateDisplay();
}

function calculateTan() {
    if (currentNumber === 'Error') return;
    
    const num = parseFloat(currentNumber);
    let result;
    
    if (isDegrees) {
        result = Math.tan(toRadians(num));
    } else {
        result = Math.tan(num);
    }
    
    result = Math.round(result * 1000000000000) / 1000000000000;
    currentNumber = result.toString();
    shouldResetScreen = true;
    updateDisplay();
}

function setDegrees() {
    isDegrees = true;
    showTemporaryMessage('DEG');
}

function setRadians() {
    isDegrees = false;
    showTemporaryMessage('RAD');
}

function showTemporaryMessage(message) {
    const originalText = expressionDisplay.textContent;
    expressionDisplay.textContent = message;
    setTimeout(() => {
        expressionDisplay.textContent = originalText;
    }, 1000);
}

// Button Animations
function animateButton(button) {
    button.classList.add('pressed');
    setTimeout(() => {
        button.classList.remove('pressed');
    }, 150);
}

function animateOperatorButton(button) {
    button.classList.add('glow');
    setTimeout(() => {
        button.classList.remove('glow');
    }, 300);
}

// Event Handlers
function handleButtonClick(e) {
    const button = e.target.closest('.btn');
    if (!button) return;
    
    animateButton(button);
    
    const number = button.dataset.number;
    const action = button.dataset.action;
    
    if (number !== undefined) {
        appendNumber(number);
    } else if (action) {
        switch (action) {
            case 'decimal':
                appendDecimal();
                break;
            case 'add':
                setOperation('add');
                animateOperatorButton(button);
                break;
            case 'subtract':
                setOperation('subtract');
                animateOperatorButton(button);
                break;
            case 'multiply':
                setOperation('multiply');
                animateOperatorButton(button);
                break;
            case 'divide':
                setOperation('divide');
                animateOperatorButton(button);
                break;
            case 'percent':
                setOperation('percent');
                animateOperatorButton(button);
                break;
            case 'negate':
                negate();
                break;
            case 'clear':
                clearAll();
                break;
            case 'equals':
                calculate();
                animateOperatorButton(button);
                break;
            case 'sin':
                calculateSin();
                break;
            case 'cos':
                calculateCos();
                break;
            case 'tan':
                calculateTan();
                break;
            case 'deg':
                setDegrees();
                break;
            case 'rad':
                setRadians();
                break;
        }
    }
}

// Keyboard Support
function handleKeyPress(e) {
    const key = e.key;
    
    // Numbers
    if (key >= '0' && key <= '9') {
        const button = document.querySelector(`[data-number="${key}"]`);
        if (button) {
            animateButton(button);
            appendNumber(key);
        }
    }
    
    // Decimal
    if (key === '.') {
        const button = document.querySelector('[data-action="decimal"]');
        if (button) {
            animateButton(button);
            appendDecimal();
        }
    }
    
    // Operators
    if (key === '+') {
        const button = document.querySelector('[data-action="add"]');
        if (button) {
            animateButton(button);
            animateOperatorButton(button);
            setOperation('add');
        }
    }
    
    if (key === '-') {
        const button = document.querySelector('[data-action="subtract"]');
        if (button) {
            animateButton(button);
            animateOperatorButton(button);
            setOperation('subtract');
        }
    }
    
    if (key === '*' || key === 'x') {
        const button = document.querySelector('[data-action="multiply"]');
        if (button) {
            animateButton(button);
            animateOperatorButton(button);
            setOperation('multiply');
        }
    }
    
    if (key === '/') {
        e.preventDefault();
        const button = document.querySelector('[data-action="divide"]');
        if (button) {
            animateButton(button);
            animateOperatorButton(button);
            setOperation('divide');
        }
    }
    
    if (key === '%') {
        const button = document.querySelector('[data-action="percent"]');
        if (button) {
            animateButton(button);
            animateOperatorButton(button);
            setOperation('percent');
        }
    }
    
    // Equals
    if (key === 'Enter' || key === '=') {
        e.preventDefault();
        const button = document.querySelector('[data-action="equals"]');
        if (button) {
            animateButton(button);
            animateOperatorButton(button);
            calculate();
        }
    }
    
    // Clear
    if (key === 'Escape' || key === 'c' || key === 'C') {
        const button = document.querySelector('[data-action="clear"]');
        if (button) {
            animateButton(button);
            clearAll();
        }
    }
    
    // Backspace
    if (key === 'Backspace') {
        if (currentNumber.length > 1) {
            currentNumber = currentNumber.slice(0, -1);
        } else {
            currentNumber = '0';
        }
        updateDisplay();
    }
    
    // Negate
    if (key === 'n' || key === 'N') {
        const button = document.querySelector('[data-action="negate"]');
        if (button) {
            animateButton(button);
            negate();
        }
    }
}

// Initialize
function init() {
    initTheme();
    updateDisplay();
    
    // Button click events
    document.querySelector('.buttons').addEventListener('click', handleButtonClick);
    
    // Theme toggle
    themeBtn.addEventListener('click', toggleTheme);
    
    // Keyboard events
    document.addEventListener('keydown', handleKeyPress);
    
    // System theme change listener
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('calculatorTheme')) {
            document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light');
        }
    });
}

// Start the calculator
init();
