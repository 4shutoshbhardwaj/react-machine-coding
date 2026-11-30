import { useState } from "react";
import {arr} from "./assets/data.js"

const App = () => {
  let [Arr,setArr]=useState(arr);
  let [task,setTask]=useState("");
  let [uid,setId]=useState(0);

  const addTask=()=>{
    if(uid>0){
      arr[uid-1].task=task;
      setId(0);
      
      setTask("");
    }else{
      
      let id=arr[arr.length-1].id+1;
      arr.push({
        "id":id,
        "task":task
      })
      setTask("");
      console.log(arr);
    }
  }

  const editData=(id)=>{
    setTask(arr[id-1].task);
    setId(id);
  }

  const delTask=(id)=>{
    setArr(arr.filter((ar)=>ar.id!=id));

  }

  return (
    <div>
      <div>
        <div className="input">
          <input type="text" placeholder="Add task" value={task} onChange={(e)=>setTask(e.target.value)}/>
        </div>
        <div className="add">
          <button className="addButton" onClick={addTask}>Add</button>
        </div>
        
      </div>
      {
        Arr.map((ar)=>(
          <div className='container' id={ar.id}>
            <div className='task'>
              <h1>{ar.task}</h1>
            </div>
            <div className='buttons'>
              <button className='edit' onClick={()=>editData(ar.id)}>Edit</button>
              <button className='delete' onClick={()=>delTask(ar.id)}>Delete</button>
            </div>
          </div>
        ))
      }
    </div>
  )
}

export default App;