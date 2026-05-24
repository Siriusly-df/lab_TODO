const list = document.getElementById('todo-list')
const itemCountSpan = document.getElementById('item-count')
const uncheckedCountSpan = document.getElementById('unchecked-count')

const savedTodos = localStorage.getItem('todos')

const todos = savedTodos
  ? JSON.parse(savedTodos)
  : [
      {
        id: 1,
        text: 'Вивчити HTML',
        checked: true
      },
      {
        id: 2,
        text: 'Вивчити CSS',
        checked: true
      },
      {
        id: 3,
        text: 'Вивчити JavaScript',
        checked: false
      }
    ]


function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos))
}


function newTodo() {
  const text = prompt('Введіть нову справу')

  if (!text) return

  const todo = {
    id: Date.now(),
    text: text,
    checked: false
  }

  todos.push(todo)

  console.log(todos)

  saveTodos()
  render(todos)
  updateCounter()
}

function renderTodo(todo) {
  return `
    <li class="list-group-item">
      <input 
        type="checkbox" 
        class="form-check-input me-2"
        id="${todo.id}"
        ${todo.checked ? 'checked' : ''}
        onchange="checkTodo(${todo.id})"
      />

      <label for="${todo.id}">
        <span class="${todo.checked ? 'text-success text-decoration-line-through' : ''}">
          ${todo.text}
        </span>
      </label>

      <button 
        class="btn btn-danger btn-sm float-end"
        onclick="deleteTodo(${todo.id})"
      >
        delete
      </button>
    </li>
  `
}

function render(todos) {
  const todosHTML = todos.map(renderTodo)
  list.innerHTML = todosHTML.join('')
}

function updateCounter() {
  itemCountSpan.innerText = todos.length

  const uncheckedTodos = todos.filter(function(todo) {
    return !todo.checked
  })
  uncheckedCountSpan.innerText = uncheckedTodos.length
}

function deleteTodo(id) {
  const index = todos.findIndex(function(todo) {
    return todo.id === id
  })
  todos.splice(index, 1)

  saveTodos()
  render(todos)
  updateCounter()
}

function checkTodo(id) {
  const todo = todos.find(function(todo) {
    return todo.id === id
  })
  todo.checked = !todo.checked

  saveTodos()
  render(todos)
  updateCounter()
}

render(todos)
updateCounter()