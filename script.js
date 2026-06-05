function addTask() {

    let input = document.getElementById("taskInput");

    if(input.value === ""){
        alert("Enter a task");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        ${input.value}
        <button onclick="completeTask(this)">Done</button>
        <button onclick="deleteTask(this)">Delete</button>
    `;

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}

function deleteTask(btn){
    btn.parentElement.remove();
}

function completeTask(btn){
    btn.parentElement.style.textDecoration = "line-through";
}
