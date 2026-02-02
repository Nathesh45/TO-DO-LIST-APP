let tasks = [];

// ADD TASK
function addTask(){

  let t = document.getElementById("task").value;

  if(t == ""){
    alert("Enter task");
    return;
  }

  tasks.push({text:t, completed:false});

  document.getElementById("task").value="";

  show();
}

// SHOW TASKS
function show(){

  let list = document.getElementById("list");
  list.innerHTML = "";

  tasks.forEach((x,i)=>{

    list.innerHTML += `
      <div class="item">
        <span onclick="toggle(${i})"
              class="${x.completed?'done':''}">
          ${x.text}
        </span>

        <button onclick="del(${i})">Delete</button>
      </div>
    `;
  });
}

// DELETE TASK
function del(i){
  tasks.splice(i,1);
  show();
}

// MARK COMPLETED
function toggle(i){
  tasks[i].completed = !tasks[i].completed;
  show();
}
