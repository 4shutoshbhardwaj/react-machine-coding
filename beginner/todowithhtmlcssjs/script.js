let arr=[
    {
        "id":1,
        "task":"Studying",
        "completed":false
    },
    {
        "id":2,
        "task":"Studying",
        "completed":false
    },
    {
        "id":3,
        "task":"Studying",
        "completed":false
    },
    {
        "id":4,
        "task":"Studying",
        "completed":false
    },
    {
        "id":5,
        "task":"Studying",
        "completed":false
    }
];

let list;
let tab=document.querySelector(".tasks");
list=JSON.parse(localStorage.getItem('todoList'));
if(!list){
    list=arr;
    localStorage.setItem("todoList",JSON.stringify(list));
}

function render(item){
    let newDiv=document.createElement("div");
    let firstDiv=document.createElement("div");
    let secondDiv=document.createElement("div");
    let img=document.createElement("img");
    let p=document.createElement("p");
    firstDiv.className="first";
    secondDiv.className="second";
    newDiv.className="task";
    newDiv.dataset.key=item.id;
    img.src=item.completed?"./checked.png":"./unchecked.png";
    p.textContent=item.task;
    p.style.textDecoration=item.completed?"line-through":"none";
    secondDiv.textContent="X";
    firstDiv.appendChild(img);
    firstDiv.appendChild(p);
    firstDiv.addEventListener("click",()=>{
        item.completed=!item.completed;
        localStorage.setItem("todoList",JSON.stringify(list));
        img.src = item.completed ? "./checked.png" : "./unchecked.png";
        p.style.textDecoration = item.completed ? "line-through" : "none";
    })
    secondDiv.addEventListener("click",(e)=>{
        e.stopPropagation();
        list=list.filter((li)=>li.id!=item.id);
        localStorage.setItem("todoList",JSON.stringify(list));
        newDiv.remove();
    })
    newDiv.appendChild(firstDiv);
    newDiv.appendChild(secondDiv);
    tab.appendChild(newDiv);
}


for(let i=0;i<list.length;i++){
    render(list[i]);
}
console.log(tab);

let addButton=document.querySelector(".addButton");
addButton.addEventListener("click",()=>{
    let task=document.querySelector("#input-box").value.trim();
    if(task){
        let newTask=({
            "id":list.length>0?list[list.length-1].id+1:1,
            "task":task,
            "completed":false
        })
        render(newTask);
        list.push(newTask);
        document.querySelector("#input-box").value="";
        localStorage.setItem("todoList",JSON.stringify(list));
    }
})