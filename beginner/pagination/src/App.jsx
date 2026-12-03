import { useState } from 'react'
import {arr} from "./assets/data.js"
import './App.css'

function App() {
  const [page, setPage] = useState(1)
  let totalPages=Math.floor(arr.length/10);
  const data = arr.slice((page-1)*10,page*10);
  console.log(data,totalPages,page,arr);

  return (
    <>
      <div className='container'>
        {
          data.map((ar)=>(
            <h1 key={ar.id}>{ar.firstName}</h1>
          ))
        }
      </div>
      <div className='buttons'>
        <button className='prev' disabled={page<=1} onClick={()=>setPage(page-1)}>Prev</button>
        <button className='next' disabled={page>=totalPages} onClick={()=>setPage(page+1)}>Next</button>
      </div>
    </>
  )
}

export default App
