const input = document.getElementById("taskInput");
const button = document.getElementById("addBtn");
const list = document.getElementById("taskList");

button.addEventListener("click", addTask);
input.addEventListener("keypress",(e) => { if(e.key === "Enter") addTask();    
});

function addTask() {
    const text = input.value.trim();
    if(!text) return;
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = text;

    span.onclick = () => {
        li.classList.toggle("completed");
    };

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.classList.add("delete-btn");

    delBtn.onclick = () =>{
        li.remove();
    };

    li.appendChild(span);
    li.appendChild(delBtn);
    list.appendChild(li);

    input.value = "";
}
