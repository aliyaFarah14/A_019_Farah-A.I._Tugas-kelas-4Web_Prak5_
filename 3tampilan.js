// DIGITAL CLOCK (WIB — UTC+7)
function updateClock() {
  const now = new Date();

 // Konversi ke WIB (UTC+7)
  const wibTime = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Jakarta" }));

  const hours = String(wibTime.getHours()).padStart(2, '0');
  const minutes = String(wibTime.getMinutes()).padStart(2, '0');
  const seconds = String(wibTime.getSeconds()).padStart(2, '0');
  const timeString = `${hours}:${minutes}:${seconds}`;

// Format wakuu Indonesia
    const options = { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric',
    timeZone: 'Asia/Jakarta'
  };
  const dateString = wibTime.toLocaleDateString('id-ID', options);

  document.getElementById('clock').textContent = timeString;
  document.getElementById('date').textContent = dateString;
}

updateClock();
setInterval(updateClock, 1000);


// TO-DO LIST 
const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');
const emptyMessage = document.getElementById('empty-message');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function renderTasks() {
  taskList.innerHTML = '';
  if (tasks.length === 0) {
    emptyMessage.classList.remove('hidden');
  } else {
    emptyMessage.classList.add('hidden');
    tasks.forEach((task, index) => {
      const li = document.createElement('li');
      li.className = 'flex items-center justify-between p-3 bg-gray-50 rounded-lg border';
      li.innerHTML = `
        <span class="text-gray-800">${task}</span>
        <button data-index="${index}" class="delete-btn text-red-500 hover:text-red-700 font-bold ml-2">×</button>
      `;
      taskList.appendChild(li);
    });
  }
}

function addTask() {
  const text = taskInput.value.trim();
  if (text) {
    tasks.push(text);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    taskInput.value = '';
    renderTasks();
    taskInput.focus();
  }
}

addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTask();
});

taskList.addEventListener('click', (e) => {
  if (e.target.classList.contains('delete-btn')) {
    const index = parseInt(e.target.dataset.index);
    tasks.splice(index, 1);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
  }
});

renderTasks();


// CALCULATOR
const display = document.getElementById('display');
let currentInput = '0';
let operator = null;
let previousInput = null;
let shouldResetScreen = false;

function updateDisplay() {
  display.textContent = currentInput;
}

function appendNumber(number) {
  if (currentInput === '0' || shouldResetScreen) {
    currentInput = number;
    shouldResetScreen = false;
  } else {
    currentInput += number;
  }
  updateDisplay();
}

function appendDecimal() {
  if (shouldResetScreen) {
    currentInput = '0.';
    shouldResetScreen = false;
    updateDisplay();
    return;
  }
  if (!currentInput.includes('.')) {
    currentInput += '.';
    updateDisplay();
  }
}

function setOperator(op) {
  if (operator !== null) calculate();
  previousInput = parseFloat(currentInput);
  operator = op;
  shouldResetScreen = true;
}

function calculate() {
  if (operator === null || shouldResetScreen) return;
  let result;
  const current = parseFloat(currentInput);
  switch (operator) {
    case '+': result = previousInput + current; break;
    case '−': result = previousInput - current; break;
    case '×': result = previousInput * current; break;
    case '÷': result = previousInput / current; break;
    default: return;
  }
  currentInput = String(result);
  operator = null;
  previousInput = null;
  shouldResetScreen = true;
  updateDisplay();
}

function clearDisplay() {
  currentInput = '0';
  operator = null;
  previousInput = null;
  shouldResetScreen = false;
  updateDisplay();
}

function deleteLast() {
  if (currentInput.length === 1 || (currentInput.length === 2 && currentInput.startsWith('-'))) {
    currentInput = '0';
  } else {
    currentInput = currentInput.slice(0, -1);
  }
  updateDisplay();
}

function toggleSign() {
  currentInput = String(-parseFloat(currentInput));
  updateDisplay();
}

// Tombol delegasi acara
  document.querySelectorAll('.calc-btn').forEach(button => {
  button.addEventListener('click', () => {
    const value = button.textContent;

    if (!isNaN(value) || value === '0') {
      appendNumber(value);
    } else if (value === '.') {
      appendDecimal();
    } else if (value === 'C') {
      clearDisplay();
    } else if (value === '⌫') {
      deleteLast();
    } else if (value === '±') {
      toggleSign();
    } else if (value === '=') {
      calculate();
    } else if (['+', '−', '×', '÷'].includes(value)) {
      setOperator(value);
    }
  });
});

updateDisplay();