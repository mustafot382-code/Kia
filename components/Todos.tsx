import axios from "axios"
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { Todoss } from "../types";

function Todos() {

  const a=  useParams()
  const [todos,setTodos]=useState<Todoss[]>([])

  useEffect(()=>{
    getTodos()
  },[a])

const getTodos=async()=>{
    try{
       const {data}=await axios.get("https://jsonplaceholder.typicode.com/todos?userId="+a.id)
       console.log(data);
       
       setTodos(data)
    }
    catch(error){
console.log(error);
    }
}
  return (
    <div>

<table className="table table-bordered text-white bg-dark">
    <thead>
        <tr>
            <th>N</th>
            <th>Title</th>
        </tr>
    </thead>
    <tbody>
        {todos.map((todo)=>(
            <tr>
                <td>{todo.id}</td>
                <td>{todo.title}</td>
            </tr>
        ))}
    </tbody>
</table>


    </div>
  )
}

export default Todos