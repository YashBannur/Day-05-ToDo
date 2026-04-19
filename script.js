const STORAGE_KEY = 'todoAppTasks';
const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');
const taskCount = document.getElementById('task-count');

let tasks = [];

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function loadTasks() {
  const stored = localStorage.getItem(STORAGE_KEY);
  tasks = stored ? JSON.parse(stored) : [];
}

function updateTaskCount() {
  const count = tasks.length;
  taskCount.textContent = count === 1 ? '1 task' : `${count} tasks`;
}

function updateEmptyState() {
  const hasItems = tasks.length > 0;
  const existingMessage = document.querySelector('.empty-message');

  if (!hasItems && !existingMessage) {
    const message = document.createElement('p');
    message.className = 'empty-message';
    message.textContent = 'No tasks yet. Add one above!';
    taskList.appendChild(message);
  } else if (hasItems && existingMessage) {
    existingMessage.remove();
  }
}

function createTaskItem(task) {
  const listItem = document.createElement('li');
  listItem.className = 'task-item';
  listItem.dataset.id = task.id;

  const taskText = document.createElement('p');
  taskText.className = 'task-text';
  taskText.textContent = task.text;
  if (task.completed) {
    taskText.classList.add('completed');
  }

  const actions = document.createElement('div');
  actions.className = 'task-actions';

  const completeBtn = document.createElement('button');
  completeBtn.className = 'complete-btn';
  completeBtn.textContent = task.completed ? '↺' : '✔';
  completeBtn.title = task.completed ? 'Mark incomplete' : 'Mark complete';
  completeBtn.addEventListener('click', () => {
    task.completed = !task.completed;
    taskText.classList.toggle('completed');
    completeBtn.textContent = task.completed ? '↺' : '✔';
    completeBtn.title = task.completed ? 'Mark incomplete' : 'Mark complete';
    saveTasks();
  });

  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'delete-btn';
  deleteBtn.textContent = '❌';
  deleteBtn.title = 'Delete task';
  deleteBtn.addEventListener('click', () => {
    tasks = tasks.filter((current) => current.id !== task.id);
    listItem.remove();
    saveTasks();
    updateTaskCount();
    updateEmptyState();
  });

  actions.appendChild(completeBtn);
  actions.appendChild(deleteBtn);
  listItem.appendChild(taskText);
  listItem.appendChild(actions);

  return listItem;
}

function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach((task) => taskList.appendChild(createTaskItem(task)));
  updateEmptyState();
  updateTaskCount();
}

function addTask() {
  const text = taskInput.value.trim();

  if (text === '') {
    taskInput.focus();
    return;
  }

  const newTask = {
    id: Date.now().toString(),
    text,
    completed: false,
  };

  tasks.push(newTask);
  saveTasks();
  taskList.appendChild(createTaskItem(newTask));
  updateTaskCount();
  updateEmptyState();
  taskInput.value = '';
  taskInput.focus();
}

addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    addTask();
  }
});

loadTasks();
renderTasks();
