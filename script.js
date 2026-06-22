// Selecting DOM Elements
const loginContainer = document.getElementById('login-container');
const todoContainer = document.getElementById('todo-container');
const loginBtn = document.getElementById('login-btn');
const logoutBtn = document.getElementById('logout-btn');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const errorMsg = document.getElementById('error-msg');
const userDisplay = document.getElementById('user-display');

const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// Load tasks from LocalStorage when the page loads
document.addEventListener('DOMContentLoaded', loadTasks);

// 1. LOGIN FUNCTIONALITY (Allows any username and password)
loginBtn.addEventListener('click', () => {
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    if (username !== "" && password !== "") {
        userDisplay.innerText = username;
        loginContainer.classList.add('hidden'); 
        todoContainer.classList.remove('hidden'); 
        errorMsg.innerText = ""; 
    } else {
        errorMsg.innerText = "Please enter both username and password!";
    }
});

// 2. LOGOUT FUNCTIONALITY
logoutBtn.addEventListener('click', () => {
    todoContainer.classList.add('hidden');
    loginContainer.classList.remove('hidden');
    usernameInput.value = "";
    passwordInput.value = "";
});

// 3. DAILY ROUTINE / TO-DO LIST FUNCTIONALITY
addBtn.addEventListener('click', () => {
    const routineText = todoInput.value.trim();
    if (routineText === "") {
        alert("Please enter a task first!");
        return;
    }
    
    createTaskElement(routineText, false);
    saveTasksToLocalStorage();
    todoInput.value = ""; // Clear input
});

todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const routineText = todoInput.value.trim();
        if (routineText === "") {
            alert("Please enter a task first!");
            return;
        }
        createTaskElement(routineText, false);
        saveTasksToLocalStorage();
        todoInput.value = "";
    }
});

// Function to create and render a task item in the UI
function createTaskElement(text, isCompleted) {
    const li = document.createElement('li');
    li.innerHTML = `
        <div class="todo-item-left">
            <input type="checkbox" class="status-checkbox" ${isCompleted ? 'checked' : ''}>
            <span class="task-text ${isCompleted ? 'completed' : ''}">${text}</span>
        </div>
        <button class="delete-btn">X</button>
    `;

    const checkbox = li.querySelector('.status-checkbox');
    const taskText = li.querySelector('.task-text');
    
    // Handle Checkbox Toggling (Tick Feature)
    checkbox.addEventListener('change', () => {
        if (checkbox.checked) {
            taskText.classList.add('completed');
        } else {
            taskText.classList.remove('completed');
        }
        saveTasksToLocalStorage(); // Resave when tick status changes
    });

    // Handle delete button click
    li.querySelector('.delete-btn').addEventListener('click', () => {
        li.remove();
        saveTasksToLocalStorage(); // Resave after deletion
    });

    todoList.appendChild(li);
}

// 4. LOCALSTORAGE FUNCTIONS

// Save all current tasks to LocalStorage
function saveTasksToLocalStorage() {
    const tasks = [];
    const liElements = todoList.querySelectorAll('li');
    
    liElements.forEach(li => {
        const text = li.querySelector('.task-text').innerText;
        const isCompleted = li.querySelector('.status-checkbox').checked;
        tasks.push({ text: text, completed: isCompleted });
    });
    
    localStorage.setItem('dailyTasks', JSON.stringify(tasks));
}

// Load and display tasks from LocalStorage
function loadTasks() {
    const savedTasks = localStorage.getItem('dailyTasks');
    if (savedTasks) {
        const tasks = JSON.parse(savedTasks);
        tasks.forEach(task => {
            createTaskElement(task.text, task.completed);
        });
    }
}
