let task_list = document.getElementById('task-list')
let data=JSON.parse(localStorage.getItem('todoData'))||[]

window.onload=function(){
    data.forEach(element =>createtask(element))
}

function getdata() {
    let input = document.getElementById('c_task')
    let create_task = input.value.trim()
    if (create_task === '') {
        alert('Task should not be empty')
        return

    }
    data.push(create_task)
    localStorage.setItem('todoData',JSON.stringify(data))
    createtask(create_task)
    
    input.value = ''

}

function createtask(taskText){
    let p = document.createElement('p')


    let check_box = document.createElement('input')
    check_box.type = 'checkbox'

    let text = document.createElement('span')
    text.textContent = taskText

    let deleteBtn = document.createElement("button")
    deleteBtn.textContent = "Delete"


    deleteBtn.onclick = function () {
        p.remove()
        data=data.filter(t=>t!==taskText)
        localStorage.setItem('todoData',JSON.stringify(data))
    }

    p.appendChild(check_box)
    p.appendChild(text)
    p.appendChild(deleteBtn)
    task_list.appendChild(p)
}
