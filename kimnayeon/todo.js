const todos =[];
const completed = [];

//할 일 추가 
function addTodo(){
    const input=document.getElementById("todoInput");
    const value = input.value.trim();

    if(value){
        todos.push(value);
        completed.push(false);
        input.value="";
        renderTodos();
    }
}

//화면에 리스트 
function renderTodos(){
    const list = document.getElementById("todoList");
    list.innerHTML = "";

    todos.forEach((todo, index) => {
        const li = document.createElement("li");

       // 체크박스 js 조건 2 
        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.className = "todo-checkbox";

        checkbox.checked = completed[index];

        checkbox.onclick = () => {
            completed[index] = checkbox.checked;

            renderTodos();
        };   
           

        const span = document.createElement("span");
        span.textContent = todo;

        if (completed[index]) {
            span.style.textDecoration = "line-through";
            span.style.color ="grey";
        }

        const btn = document.createElement("button");
        btn.textContent = "삭제";
        btn.onclick = () => removeTodo(index);

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(btn);
        list.appendChild(li);
    });
}

//삭제
function removeTodo(index){
    todos.splice(index, 1);
    completed.splice(index, 1);
    renderTodos();
}

// js 조건 1
document.getElementById("todoInput").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        addTodo();
    }
});


