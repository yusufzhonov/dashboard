import { todos } from "./libs/db.js"
import { createTableCard } from "./components/tableCard.js"
import { createUserCard } from "./components/userCard.js"
import { render } from "./libs/utils.js"

let tableView = document.querySelector('#tableView')
let cardsView = document.querySelector('#cardsView')
let modalOverlay = document.querySelector('#modalOverlay')
let form = document.querySelector('form')
let tbody = document.querySelector('tbody')
let btnTableView = document.querySelectorAll('.view-toggle button')[0]
let btnCardsView = document.querySelectorAll('.view-toggle button')[1]
let btnAdd = document.querySelector('.btn-add')
let btnSubmit = document.querySelector('.btn-submit')

let allTodos = JSON.parse(localStorage.getItem('todos'))

if (!allTodos) {
    allTodos = [...todos]
    localStorage.setItem('todos', JSON.stringify(allTodos))
}

render(allTodos, tbody, createTableCard)

btnAdd.onclick = () => {
    modalOverlay.classList.add('active')
}

modalOverlay.onclick = (e) => {
    if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active')
        form.reset()
    }
}

btnTableView.onclick = () => {
    tableView.classList.remove('hidden')
    cardsView.classList.add('hidden')
    btnTableView.classList.add('active')
    btnCardsView.classList.remove('active')
    
    render(allTodos, tbody, createTableCard)
}

btnCardsView.onclick = () => {
    cardsView.classList.remove('hidden')
    tableView.classList.add('hidden')
    btnCardsView.classList.add('active')
    btnTableView.classList.remove('active')
    
    render(allTodos, cardsView, createUserCard)
}

form.onsubmit = (e) => {
    e.preventDefault()
    
    let obj = {}
    let fn = new FormData(form)
    
    fn.forEach((value, key) => {
        obj[key] = value
    })
    
    let newTodo = {
        id: allTodos.length + 1,
        name: obj.title,
        description: obj.description,
        status: obj.status === 'done',
        date: obj.date,
        time: obj.time
    }
    
    allTodos.push(newTodo)
    
    
    if (tableView.classList.contains('hidden')) {
        render(allTodos, cardsView, createUserCard)
    } else {
        render(allTodos, tbody, createTableCard)
    }
    
    localStorage.setItem('todos', JSON.stringify(allTodos))

    modalOverlay.classList.remove('active')
    form.reset()
}