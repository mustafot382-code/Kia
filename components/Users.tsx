import axios from "axios";
import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";
import type { User } from "../types";


function Users() {
const navigate=useNavigate()

    const [users,setusers]=useState<User[]>([])

useEffect(()=>{
    getUser()
},[])

const handleTodos=(id:number)=>{
navigate("/todos/"+id)
}

const handleAlbums=(id:number)=>{
    navigate("/albums/"+id)
}
const handlePosts=(id:number)=>{
    navigate("/posts/"+id)
}

const getUser=async()=>{
    try{
const {data}=await axios.get("https://jsonplaceholder.typicode.com/users")
setusers(data)


    }
    catch(error){
console.log(error);

    }
}


  return (
    <div>

<table className="table table-bordered bg-dark text-white">
    <thead>
        <tr>
            <th>N</th>
            <th>Name</th>
            <th>Email</th>
            <th>Action</th>
        </tr>
    </thead>
    <tbody>
        {users.map((user)=>(
            <tr key={user.id}>
             <td>{user.id}</td>
             <td>{user.name}</td>
             <td>{user.email}</td>
             <td className="flex gap-2">
<button onClick={()=>handleTodos(user.id)} className="btn btn-warning">Todos</button>
<button onClick={()=>handlePosts(user.id)} className="btn btn-dark">Posts</button>
<button onClick={()=>handleAlbums(user.id)} className="btn btn-primary">Albums</button>

             </td>
            </tr>
        ))}
    </tbody>
</table>



    </div>
  )
}

export default Users
