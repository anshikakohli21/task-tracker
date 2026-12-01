
const input= document.getElementById('task-input')
const addBtn = document.getElementById('addBtn')
const list = document.getElementById('task-list')
const all = document.getElementById("all")
const pending = document.getElementById("pending")
const completed = document.getElementById("completed")

const tasks=[]

function createTaskNode(task,index){
    const li= document.createElement('li')
    li.classList.add("h-10","bg-[#33353e]", "rounded-[8px]","my-3","mx-10","px-7","text-1xl","flex","items-center","gap-3")
    const checkbox= document.createElement('input')
    checkbox.setAttribute("type","checkbox")
    checkbox.checked = !!task.completed
    const deleteBtn = document.createElement('button')
    deleteBtn.innerText = "Delete"
    
    li.appendChild(checkbox)
    const taskText = document.createElement('span')
    taskText.textContent = task.text
    li.appendChild(taskText)
    li.appendChild(deleteBtn)

    checkbox.classList.add("h-5","w-7","accent-pink-500")

    deleteBtn.classList.add("bg-red-500","rounded-md", "ml-auto","px-4")

    checkbox.addEventListener("change",() => {
        task.completed = checkbox.checked
        saveTasks()

        if(checkbox.checked){
            taskText.style.textDecoration = "line-through"
        }else{taskText.style.textDecoration = "none"}
    })
    
    
    deleteBtn.addEventListener('click',() =>{
        deleteTask(index)
    })

    return li

}

function addTask(){
    let task = input.value
    if(task.trim() === ""){
        return
    }
    
    const newTask = {
        text: task,
        completed:false
    }

    tasks.push(newTask)
    saveTasks()
    input.value=""
    render(tasks)
}

function render(array){
    list.innerHTML = ""

    array.forEach((task,index) => {
        const node = createTaskNode(task,index)
        list.appendChild(node)
    })
}

function deleteTask(index){
    tasks.splice(index,1)
    saveTasks()
    render(tasks)
}



function saveTasks(){
    localStorage.setItem('tasks',JSON.stringify(tasks));
}

function loadTasks(){
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || []
    tasks.push(...savedTasks)
    render(tasks)
}

addBtn.addEventListener('click',addTask)

completed.addEventListener('click',() => { 
    const completedTasks = tasks.filter( task => task.completed)
    render(completedTasks)
})

pending.addEventListener('click',() =>{
    const pendingTasks = tasks.filter(task => !task.completed) || []
    render(pendingTasks)
})

all.addEventListener('click',() => {
    render(tasks)
})

input.addEventListener("keydown",() => {
    if (event.key === "Enter"){
        addTask()
    }
})

loadTasks();