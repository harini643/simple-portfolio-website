//script.js

// --- DOM references ---
const input = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const tasklist = document.getElementById('task-list');

const STORAGE_KEY = 'todoTasks_v1'; // localstorage key

// ---Utility: generate ID ---
function generateId(){
    return 't_' + Date.now() + '_' +Math.floor(Math.random() * 1000);
}

// --- Load saved tasks from localStorage and render them ---
function loadTasks(){
    const raw = localStorage.getItem(STORAGE_KEY);
    if(!raw) return [];
    try{
        return JSON.parse(raw);
    }catch(e){
        console.error('Could not parse tasks from storage, resetting.',e);
        localStorage.removeItem(STORAGE_KEY);
        return [];
    }
}

//--- Render one task object into the DOM ---
function renderTask(task){
    //create elements
    const li = document.createElement('li');
    li.className = 'task-item';
    li.dataset.id = task.id;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'task-checkbox';
    checkbox.checked = task.completed;
    checkbox.setAttribute('aria-label','Mark task complete');

    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = task.text;
    if(task.completed) span.classList.add('completed');

    const delBtn = document.createElement('button');
    delBtn.className = 'task-delete';
    delBtn.textContent = 'Delete';
    delBtn.setAttribute('aria-label','Delete task');

    //assemble
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(delBtn);

    // event listeners for this task
    checkbox.addEventListener('change', () => toggleTaskCompleted(task.id));
    delBtn.addEventListener('click', () => deleteTask(task.id));

    tasklist.appendChild(li);
}

// --- Re-render entire list from tasks array (clears them repopulates) ---
function renderTasks(tasks){
    tasklist.innerHTML = '';
    tasks.forEach(renderTask);

}

// --- Add new task (called when user clicks add or presses enter) ---
function addTask(text){
    const trimmed = text.trim();
    if(!trimmed){
        // optional: show a small UI message instead of alert
        alert('Please enter a non-empty task');
        return;
    }
    const tasks = loadTasks();
    const newTask = {
        id: generateId();
        text: trimmed,
        completed:false
    };
    tasks.unshift(newTask);
    saveTasks(tasks);
    renderTasks(tasks);
    input.value = '';
    input.focus();
}

// --- Delete task by id ---
function deleteTask(id){
    let tasks = loadTasks();
    tasks = tasks.filter(t => t.id !==id);
    saveTasks(tasks);
    renderTasks(tasks);
}

// --- Toggle Completed State ---
function toggleTaskCompleted(id){
    const tasks = loadTasks();
    const idx = tasks.findIndex(t => t.id === id);
    if(idx === -1) return;
    tasks[idx].completed = !tasks[idx].completed;
    saveTasks(tasks);
    renderTasks(tasks);
}

// --- Initialize: attach UI handlers and render saved tasks ---
function init(){
    //add button click
    addBtn.addEventListener('click', () => addTask(input.value));

    //allow enter key to add
    input.addEventListener('keydown',(e) => {
        if(e.key === 'Enter'){
            addTask(input.value);
        }
    });

    // load and render saved tasks
    const tasks = loadTasks();
    renderTasks(tasks);
}

// run init on page load
document.addEventListener('DOMContentLoaded',init);