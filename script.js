
const addTaskBtn=document.getElementById('add-task-btn')
const form=document.getElementById('form')
const container=document.getElementById('container')
const closeFormBtn=document.getElementById('close-form-btn')
const titleInput=document.getElementById('title-input')
const descriptionInput=document.getElementById('description-input')
const dateInput=document.getElementById('date-input')
const createOrUpdateBtn=document.querySelector('.create-or-update-task-btn')
const taskContainer=document.getElementById('task-container')
const dialogMsg=document.getElementById('dialog-msg')
const dialogYes=document.getElementById('yes')
const dialogNo=document.getElementById('no')
const autoBtn=document.getElementById('auto-button')
const generateDialog=document.getElementById('generate-dialog-msg')
const dialogInput=document.getElementById('dialog-input')
const dialogCreateBtn=document.getElementById('dialog-create')
const closeGenerateDialog=document.getElementById('close-generate-dialog')
const todaysTaskbtn=document.getElementById('today-task-btn')





const genEvents = [
  {
    title: "Game",
    description: "Design and implement a simple game that includes rules, scoring logic, and interactive feedback. Focus on user engagement and replayability."
  },
  {
    title: "Sport",
    description: "Create a visual dashboard that tracks performance metrics for a selected sport. Include features like score updates, player stats, and match history."
  },
  {
    title: "Church",
    description: "Build a digital interface for a church community, featuring event scheduling, inspirational messages, and a prayer request form."
  },
  {
    title: "Hobbywork",
    description: "Develop a personal hobby tracker that allows users to log progress, set goals, and receive motivational feedback. Use expressive UI elements to enhance experience."
  },
  {
    title: "Pray",
    description: "Construct a minimalist prayer journal app with daily prompts, reflection space, and optional reminders. Prioritize calm design and emotional resonance."
  },
  {
    title: "Read",
    description: "Develop a reading tracker that allows users to log books, set reading goals, and receive progress updates. Include expressive UI elements for motivation."
  },
  {
    title: "Code",
    description: "Build a coding playground where users can write, test, and visualize JavaScript logic—especially recursion, type coercion, and binary conversion."
  },
  {
    title: "Cook",
    description: "Create a recipe manager that supports ingredient conversion, step-by-step instructions, and animated feedback for successful completion."
  },
  {
    title: "Meditate",
    description: "Design a minimalist meditation timer with calming visuals, session history, and optional reminders. Prioritize emotional resonance and simplicity."
  },
  {
    title: "Sketch",
    description: "Implement a digital sketchpad with basic drawing tools, layer support, and save/share functionality. Focus on intuitive controls and creative freedom."
  },
   {
    title: "Fuck Someone",
    description: "Anyone"
  },
  {
    title: "Fast",
    description: "Go 30 days like Jesus our lord did"
  },

];



const removeSpecialChars = (val) => {
  return val.trim().replace(/[^A-Za-z0-9\-\s]/g, '')//or val.trim().replace(/[^A-Za-z0-9 \]/g, '')
}


const taskData=JSON.parse(localStorage.getItem('myData')) || []
let currentTask={}

const addOrUpdateTask=()=>{
/*if(!titleInput.value){
alert('please fill in the title')
return;
}*/
    const findIndexes=taskData.findIndex(item=>item.id===currentTask.id)
      const inputDate = new Date(dateInput.value);
  const todayStr = new Date().toISOString().slice(0, 10);
  const inputDateStr = inputDate.toISOString().slice(0, 10);
  const inputTimeStr = inputDate.toTimeString().slice(0, 5); // "HH:MM"

  const displayDate = inputDateStr === todayStr
    ? `Today at ${inputTimeStr}`
    : dateInput.value.replace('T', ' AT ');


const task={
    id: currentTask.id || `${removeSpecialChars(titleInput.value).toLowerCase()}-${Date.now()}`,
        title:titleInput.value,
        date:displayDate,
        description:descriptionInput.value
    }
   if(findIndexes===-1){
taskData.unshift(task)
   }else{
    taskData[findIndexes]=task
   }

    
localStorage.setItem('myData',JSON.stringify(taskData))
updateContainer()
currentTask={}
}

const updateContainer=()=>{
    if(taskData.length===0){
        taskContainer.innerHTML=`<h2>Please add activities...</h2>`
        return
    }
    taskContainer.innerHTML=''

taskData.forEach(({id,title,date,description})=>{
    (taskContainer.innerHTML+=`<div id="${id}" class="task-object">
    <h3>Title: ${title}</h3>
    <p>Date: ${date}</p>
    <p>Description: ${description}</p>
    <button class="edit-btn" onclick="editTask(this)"><i class= "fi fi-rr-edit">
</i>Edit</button>
    <button class="delete-btn" onclick="deleteTask(this)">Delete</button>
    </div>`)
})

}
const deleteTask=(button)=>{
    
const findIndexes=taskData.findIndex(item=>item.id===button.parentElement.id)
button.parentElement.remove()
taskData.splice(findIndexes,1)
localStorage.setItem('myData',JSON.stringify(taskData))
}

const editTask=(button)=>{
const findIndexes=taskData.findIndex(item=>item.id===button.parentElement.id)

currentTask=taskData[findIndexes]
titleInput.value = currentTask.title;
  dateInput.value = currentTask.date;
  descriptionInput.value = currentTask.description;

  createOrUpdateBtn.innerText='Update Task'
  toggleForm()

}

const toggleForm=()=>{
form.classList.toggle('hidden')
container.classList.toggle('hidden')
taskContainer.classList.toggle('hidden')
}

form.addEventListener('submit',(e)=>{
    e.preventDefault()
    
addOrUpdateTask()
toggleForm()
form.reset()
})


addTaskBtn.addEventListener('click',()=>{
toggleForm()
createOrUpdateBtn.innerText='Add Task'
})

closeFormBtn.addEventListener('click',()=>{
const checkInput=titleInput.value || dateInput.value || descriptionInput.value
if(checkInput){
dialogMsg.showModal()
}else{
    toggleForm()
}

}) 

dialogYes.addEventListener('click',()=>{
    dialogMsg.close()
    form.reset()
toggleForm()
})
dialogNo.addEventListener('click',()=>{
dialogMsg.close()
})

dialogCreateBtn.addEventListener('click',()=>{
  const limit = Number(dialogInput.value);
  if (!limit || limit <= 0) {
    dialogInput.classList.add('input-error'); // optional visual feedback
    return;
  }
  generateDialog.close();
  autoGenerate(limit);
   location.reload()
})

/*
 const autoGenerate = (limit) => {
  let safe=[]
  
  // Generate limit amount of task
  for (let i = 0; i < limit; i++) {

const random=Math.floor(Math.random() * genEvents.length)

    const task = {
      id: `task-${Date.now()}-${i}`,
      title: `${genEvents[random].title}`,
      date: new Date(Date.now() + i * 86400000).toISOString().slice(0,16).replace('T',' AT '), // today + i days
      description: `${genEvents[random].description}`
    };
    safe.push(task);
  }
taskData.push(...safe)
  localStorage.setItem('myData', JSON.stringify(taskData))
   updateContainer();
    
};
*/

const autoGenerate = (limit) => {
  let safe = [];
  const now = new Date(); // current date and time
  const todayStr = now.toISOString().slice(0, 10); // "YYYY-MM-DD"

  for (let i = 0; i < limit; i++) {
    const random = Math.floor(Math.random() * genEvents.length);
    const taskDate = new Date(now.getTime() + i * 86400000);
    const taskDateStr = taskDate.toISOString().slice(0, 10);
    const taskTimeStr = taskDate.toTimeString().slice(0, 5); // "HH:MM"

    const displayDate = taskDateStr === todayStr
      ? `Today at ${taskTimeStr}`
      : taskDate.toISOString().slice(0, 16).replace('T', ' AT ');

    const task = {
      id: `task-${Date.now()}-${i}`,
      title: genEvents[random].title,
      date: displayDate,
      description: genEvents[random].description
    };

    safe.push(task);
  }

  taskData.push(...safe);
  localStorage.setItem('myData', JSON.stringify(taskData));
  updateContainer();
};


closeGenerateDialog.addEventListener('click',()=>{
  generateDialog.close()
})

autoBtn.addEventListener('click',()=>{
generateDialog.showModal()

})

let todayClickedOnce=false
todaysTaskbtn.addEventListener('click', () => {
  if (todayClickedOnce) {
    location.reload(); // Refresh the page
    return;
  }

  todayClickedOnce = true;


  const todayStr = new Date().toISOString().slice(0, 10); // "YYYY-MM-DD"

  const todayTasks = taskData.filter(task => {
    const taskDate = task.date.startsWith('Today') || task.date.slice(0, 10) === todayStr;
    return taskDate;
  });

  taskContainer.innerHTML = ''; // Clear previous content

  if (todayTasks.length === 0) {
    taskContainer.innerHTML = `<h2>No tasks for today.</h2>`;
    return;
  }

  todayTasks.forEach(task => {
    taskContainer.innerHTML += `
      <div id="${task.id}" class="task-object">
        <h3>Title: ${task.title}</h3>
        <p>Date: ${task.date}</p>
        <p>Description: ${task.description}</p>
        <button class="edit-btn" onclick="editTask(this)">
          <i class="fi fi-rr-edit"></i>Edit
        </button>
        <button class="delete-btn" onclick="deleteTask(this)">Delete</button>
      </div>
    `;
  });
});

updateContainer()

