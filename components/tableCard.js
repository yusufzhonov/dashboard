export function createTableCard(todo) {
    const tr = document.createElement('tr')
    
    const tdTitle = document.createElement('td')
    tdTitle.textContent = todo.name
    
    const tdDescription = document.createElement('td')
    tdDescription.textContent = todo.description
    
    const tdDate = document.createElement('td')
    tdDate.textContent = todo.date
    
    const tdTime = document.createElement('td')
    tdTime.textContent = todo.time
    
    const tdStatus = document.createElement('td')
    tdStatus.classList.add('task-status')
    
    if (todo.status) {
        tdStatus.classList.add('completed')
        tdStatus.textContent = 'Готово'
    } else {
        tdStatus.classList.add('not-completed')
        tdStatus.textContent = 'Не выполнено'
    }
    
    tr.append(tdTitle)
    tr.append(tdDescription)
    tr.append(tdDate)
    tr.append(tdTime)
    tr.append(tdStatus)
    
    return tr
}