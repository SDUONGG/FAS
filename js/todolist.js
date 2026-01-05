let todolist = [
    {
        id: 1,
        action: "Lam BTVN",
        done: true
    },
    {
        id: 2,
        action: "Choi game",
        done: true
    },
    {
        id: 3,
        action: "Uong thuoc",
        done: false
    },
    {
        id: 4,
        action: "Di ngu",
        done: false
    },
    {
        id: 5,
        action: "Thuc day",
        done: false
    }

]

function renderTodolist() {
    let todolist_contain_html = document.getElementById("todoList")
    todolist_contain_html.innerHTML = ""

    for (let todo of todolist) {
        let action = todo.action
        let checked = "checked"
        let completed = "completed"
        if(todo.done == false){
            checked =""
            completed =""
        } 
        todolist_contain_html.innerHTML += `
            <li class =' ${completed}' >
                <input type="checkbox" ${checked}>
                <span>${action}</span>
                <button class="delete-btn">✕</button>
            </li>
        `
    }
}
renderTodolist()
