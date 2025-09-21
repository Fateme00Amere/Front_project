const addBtn = document.querySelector(".input-todo button");
const inputBox = document.querySelector(".input-todo input");
const todolist= document.querySelector(".todo-list");
const deleteAllBtn = document.querySelector(".info-box button");
const themeToggle = document.getElementById("theme-toggle");

// for control add btn
inputBox.onkeyup =() => {
    let userEnteredvalue = inputBox.value;
    if (userEnteredvalue.trim() !=0 ){
        addBtn.classList.add("active")
    }else{
        addBtn.classList.remove("active")
    }
}


// when add btn clicked

addBtn.addEventListener('click',function(){
    let userEnteredvalue = inputBox.value;
    let date = new Date().toLocaleDateString("eng-IR" , { hour: "2-digit", minute: "2-digit" });

    const getLocalstorageData= JSON.parse(localStorage.getItem('todo')) || [];

    const MAX_LENGTH = 20;
     if (userEnteredvalue.length > MAX_LENGTH) {
        alert(`تسک نمی‌تواند بیشتر از ${MAX_LENGTH} کاراکتر باشد!`);
        return;
    }
    const LETTER_REGEX = /[a-zA-Zآ-ی]/;
      if (!LETTER_REGEX.test(userEnteredvalue)) {
        alert("تسک باید شامل حداقل یک حرف باشد و نمی‌تواند فقط عدد باشد!");
        return;
    }
    getLocalstorageData.push(userEnteredvalue + "---" +"( " + date + ")");

    localStorage.setItem('todo',JSON.stringify(getLocalstorageData));

    addBtn.classList.remove("active")


    showTasks();
})



// when delet all btn clicked

deleteAllBtn.addEventListener('click',function(){
    localStorage.removeItem('todo');
    showTasks();
})



//showing part

function showTasks(){
    let getLocalstorageData =localStorage.getItem('todo');
    if(getLocalstorageData== null){
        listArray = [];
    }else
    {
        listArray =JSON.parse(getLocalstorageData)
    }
    const pendingTasksNumb = document.querySelector(".pendingTasks")
    pendingTasksNumb.textContent=listArray.length;

    if(listArray.length>0){
        deleteAllBtn.classList.add("active")

    }else{
         deleteAllBtn.classList.remove("active")
    }

    let newTag="";
    
    listArray.forEach((element,index) => {

      newTag += `
            <li>
                ${element} 
                <span class="icon" onclick="deleteTask(${index})">×</span>
            </li>`; 
    });
    todolist.innerHTML = newTag;
    inputBox.value=""
    
}



// delete each tasks

    function deleteTask(index) {
    const getLocalstorageData = JSON.parse(localStorage.getItem("todo")) || [];
    getLocalstorageData.splice(index, 1);
    localStorage.setItem("todo", JSON.stringify(getLocalstorageData));
    showTasks();
}

showTasks();


// dark and light theme

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    themeToggle.textContent = document.body.classList.contains("dark") ? " ☾" : "☼";
    
});


// change btn and bg theme

const bgColorPicker = document.getElementById("bgColorPicker");
const btnColorPicker = document.getElementById("btnColorPicker");


bgColorPicker.addEventListener("input", (e) => {
    document.documentElement.style.setProperty("--bg-color", e.target.value);
    localStorage.setItem("bgColorPicker", e.target.value);
});

btnColorPicker.addEventListener("input", (e) => {
    document.documentElement.style.setProperty("--btn-bg", e.target.value);
    localStorage.setItem("btnColorPicker", e.target.value);
});

window.addEventListener("load", () => {
    const savedBg = localStorage.getItem("bgColorPicker");
    const savedBtn = localStorage.getItem("btnColorPicker");

 
    const defaultBg = "#32697b";
    const defaultBtn = "#7ad0e1";

    document.documentElement.style.setProperty("--bg-color", savedBg || defaultBg);
    document.documentElement.style.setProperty("--btn-bg", savedBtn || defaultBtn);

    bgColorPicker.value = savedBg || defaultBg;
    btnColorPicker.value = savedBtn || defaultBtn;
});





