
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const error = document.getElementById("error");

// Add Task function
addTaskBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        error.innerHTML = "Please enter a task!";
        return;
    }
    error.innerHTML = ""; 

    
    const li = document.createElement("li");

    
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
            span.classList.add("completed");
        } else {
            span.classList.remove("completed");
        }
    });

    
    const span = document.createElement("span");
    span.textContent = taskText;

   
    const buttonDiv = document.createElement("div");
    buttonDiv.classList.add("task-buttons");

 
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => {
        taskInput.value = span.textContent;
        addTaskBtn.textContent = "Update Task";

       
        const updateTask = () => {
            if (taskInput.value.trim() === "") {
                error.innerHTML = "Task cannot be empty!";
                return;
            }
            span.textContent = taskInput.value.trim();
            taskInput.value = "";
            addTaskBtn.textContent = "Add Task";
            error.innerHTML = "";
            addTaskBtn.removeEventListener("click", updateTask);
            addTaskBtn.addEventListener("click", addNewTask);
        };

        addTaskBtn.removeEventListener("click", addNewTask);
        addTaskBtn.addEventListener("click", updateTask);
    });

   
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete");
    deleteBtn.addEventListener("click", () => {
        taskList.removeChild(li);
    });

    
    buttonDiv.appendChild(editBtn);
    buttonDiv.appendChild(deleteBtn);
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(buttonDiv);
    taskList.appendChild(li);

    taskInput.value = "";
});


function addNewTask() {}
