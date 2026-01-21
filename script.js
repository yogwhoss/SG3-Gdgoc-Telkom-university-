
const body = document.body
const switchBtn = document.getElementById("switch-mode")
const toDoInput = document.getElementById("todo-input")
const addBtn = document.getElementById("add-btn")
const todoListContainer = document.getElementById("todo-list")


let todos = JSON.parse(localStorage.getItem("todos")) || []


const savedTheme = localStorage.getItem("theme")
if (savedTheme === "dark") {
  body.classList.add("dark-mode")
  switchBtn.innerText = "☀️ Light Mode"
} else {
  switchBtn.innerText = "🌙 Dark Mode"
}

switchBtn.addEventListener("click", () => {
  body.classList.toggle("dark-mode")

  const isDark = body.classList.contains("dark-mode")
  switchBtn.innerText = isDark ? "☀️ Light Mode" : "🌙 Dark Mode"
  localStorage.setItem("theme", isDark ? "dark" : "light")
})


function renderToDoList() {
  todoListContainer.innerHTML = ""

  if (todos.length === 0) {
    const li = document.createElement("li")
    li.textContent = "Tidak Ada"
    todoListContainer.append(li)
    localStorage.setItem("todos", JSON.stringify(todos))
    return
  }

  todos.forEach((item, index) => {
    const li = document.createElement("li")
    const span = document.createElement("span")
    const deleteBtn = document.createElement("button")

    span.textContent = item.text
    deleteBtn.textContent = "Delete"
    deleteBtn.classList.add("btn", "btn-error")


    deleteBtn.addEventListener("click", () => {
      const yakin = confirm("Yakin mau hapus?")
      if (!yakin) return

      todos = todos.filter(todo => todo.id !== item.id)
      localStorage.setItem("todos", JSON.stringify(todos))
      renderToDoList()
    })

    li.style.animationDelay = `${index * 0.1}s`

    li.appendChild(span)
    li.appendChild(deleteBtn)
    todoListContainer.append(li)
  })

  localStorage.setItem("todos", JSON.stringify(todos))
}

addBtn.addEventListener("click", () => {
  const text = toDoInput.value.trim()
  if (text === "") return

  const newTodo = {
    id: Date.now(),
    text: text
  }

  todos.push(newTodo)
  toDoInput.value = ""
  renderToDoList()
})


toDoInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addBtn.click()
  }
})


renderToDoList()
