let todos = JSON.parse(localStorage.getItem('todos')) || [];

const listElement = document.getElementById('todo-list');
const totalCountElement = document.getElementById('total-count');
const uncheckedCountElement = document.getElementById('unchecked-count');
const inputElement = document.getElementById('todo-input');

render(todos);
updateCounter();

// Завдання 2: Збереження в Local Storage
function saveToLocalStorage() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

function newTodo() {
    const text = inputElement.value.trim();
    
    if (!text) {
        alert("Будь ласка, введіть текст справи!");
        return;
    }

    const todo = {
        id: Date.now(),
        text: text,
        checked: false
    };

    todos.push(todo);
    console.log(todos);

    inputElement.value = '';

    saveToLocalStorage();
    render(todos);
    updateCounter();
}

// Крок 4: Шаблонні рядки
function renderTodo(todo) {
    return `
        <li>
            <input type="checkbox" onchange="checkTodo(${todo.id})" ${todo.checked ? 'checked' : ''}>
            <label class="${todo.checked ? 'done' : ''}">${todo.text}</label>
            <button class="delete-btn" onclick="deleteTodo(${todo.id})">Видалити</button>
        </li>
    `;
}

// Крок 5: Рендер всього списку
function render(todosArray) {
    const htmlString = todosArray.map(todo => renderTodo(todo)).join('');
    listElement.innerHTML = htmlString;
}

// Крок 6: Метод filter для підрахунку
function updateCounter() {
    const total = todos.length;
    const unchecked = todos.filter(todo => todo.checked === false).length;
    
    totalCountElement.textContent = total;
    uncheckedCountElement.textContent = unchecked;
}

function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    
    saveToLocalStorage();
    render(todos);
    updateCounter();
}

function checkTodo(id) {
    const todoIndex = todos.findIndex(todo => todo.id === id);
    
    if (todoIndex !== -1) {
        todos[todoIndex].checked = !todos[todoIndex].checked;
    }
    
    saveToLocalStorage();
    render(todos);
    updateCounter();
}