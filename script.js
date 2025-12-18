// Select required DOM elements
const taskInput = document.querySelector('.task-input');
const addBtn = document.querySelector('.add-btn');
const taskList = document.querySelector('.task-list');
const totalTasksEl = document.querySelectorAll('.stat-value')[0];
const completedTasksEl = document.querySelectorAll('.stat-value')[1];

// Update task statistics
function updateStats() {
    const tasks = document.querySelectorAll('.task-item');
    const completedTasks = document.querySelectorAll('.task-item.completed');

    totalTasksEl.textContent = tasks.length;
    completedTasksEl.textContent = completedTasks.length;
}

// Create a new task item
function createTask(taskText) {
    const li = document.createElement('li');
    li.className = 'task-item';

    li.innerHTML = `
        <input type="checkbox" class="task-checkbox">
        <span class="task-text">${taskText}</span>
        <button class="delete-btn">Delete</button>
    `;

    // Checkbox functionality (complete / incomplete)
    const checkbox = li.querySelector('.task-checkbox');
    checkbox.addEventListener('change', () => {
        li.classList.toggle('completed');
        updateStats();
    });

    // Delete functionality
    const deleteBtn = li.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', () => {
        li.remove();
        updateStats();
    });

    return li;
}

// Add task when button is clicked
addBtn.addEventListener('click', () => {
    const taskText = taskInput.value.trim();

    if (taskText === '') return;

    const taskItem = createTask(taskText);
    taskList.appendChild(taskItem);

    taskInput.value = '';
    updateStats();
});

// Add task when Enter key is pressed
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addBtn.click();
    }
});

// Initial stats update (for existing tasks in HTML)
updateStats();
