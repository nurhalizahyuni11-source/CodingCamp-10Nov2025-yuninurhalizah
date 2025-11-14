
let todos = []

function addTodo() {
    const todoInput = document.getElementById("todo-input");
    const todoDate = document.getElementById("todo-date");

    console.log("Input:", todoInput.value);
    console.log("Date:", todoDate.value);

    ///validation
    if (todoInput.value === '' || todoDate.value === '') {
        alert("please fill in both fields");
    } else {
        ///add todo item to the list
        todos.push({ text: todoInput.value, date: todoDate.value ,})
        todoInput.value = '';
        todoDate.value = '';

        renderTodos();
        }
    }

    /// Function to render todo items to the DOM
function renderTodos(list = todos) {
    /// get the todo list container
    const todoList = document.getElementById('todo-list');

    // clear existing list
    todoList.innerHTML = '';

    // render each todo item
    list.forEach((todo, _) => {
        todoList.innerHTML += `
        <li>
            <p class="text-2xl">${todo.text} <span class="text-sm text-gray-500">(${todo.date})</span></p>
            <hr />
        </li>`;
    });
}

function clearTodos() {
    todos = [];
    renderTodos();
}

function filterTodosAZ() {
    const sorted = [...todos].sort((a, b) => 
        a.text.localeCompare(b.text)
    );

    renderTodos(sorted);
}