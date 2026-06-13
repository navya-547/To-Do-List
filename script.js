let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask(){

    const text = document.getElementById("taskInput").value;
    const date = document.getElementById("taskDate").value;

    if(text.trim() === ""){
        alert("Enter a task");
        return;
    }

    tasks.push({
        text:text,
        date:date,
        completed:false
    });

    saveTasks();
    displayTasks();

    document.getElementById("taskInput").value="";
    document.getElementById("taskDate").value="";
}

function displayTasks(){

    const list = document.getElementById("taskList");
    list.innerHTML="";

    tasks.forEach((task,index)=>{

        const li = document.createElement("li");

        if(task.completed){
            li.classList.add("completed");
        }

        li.innerHTML = `
            <strong>${task.text}</strong><br>
            ${task.date || "No Date"}<br><br>

            <div class="actions">
                <button onclick="completeTask(${index})">✔</button>
                <button onclick="editTask(${index})">✏</button>
                <button onclick="deleteTask(${index})">🗑</button>
            </div>
        `;

        list.appendChild(li);
    });
}

function completeTask(index){
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    displayTasks();
}

function editTask(index){

    let newTask = prompt(
        "Edit Task",
        tasks[index].text
    );

    if(newTask){
        tasks[index].text = newTask;
        saveTasks();
        displayTasks();
    }
}

function deleteTask(index){
    tasks.splice(index,1);
    saveTasks();
    displayTasks();
}

displayTasks();