export function createUserCard(todo) {
    const taskCard = document.createElement('div')
    taskCard.classList.add('task-card')
    
    const h3 = document.createElement('h3')
    h3.textContent = todo.name
    
    const p = document.createElement('p')
    p.textContent = todo.description
    
    const taskMeta = document.createElement('div')
    taskMeta.classList.add('task-meta')
    
    const spanDate = document.createElement('span')
    spanDate.textContent = todo.date
    
    const spanTime = document.createElement('span')
    spanTime.textContent = todo.time
    
    taskMeta.append(spanDate)
    taskMeta.append(spanTime)
    
    const taskStatus = document.createElement('div')
    taskStatus.classList.add('task-status')
    
    if (todo.status) {
        taskStatus.classList.add('completed')
        taskStatus.textContent = 'Готово'
    } else {
        taskStatus.classList.add('not-completed')
        taskStatus.textContent = 'Не выполнено'
    }
    
    taskCard.append(h3)
    taskCard.append(p)
    taskCard.append(taskMeta)
    taskCard.append(taskStatus)
    
    return taskCard
}