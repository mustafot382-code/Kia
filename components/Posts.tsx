import axios from "axios"
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { Postss } from "../types";

function Posts() {

    const a= useParams()
    const [posts,setPosts]=useState<Postss[]>([])
 
    useEffect(()=>{
    getPosts()
  },[])

const getPosts=async()=>{
    try{
       const {data}=await axios.get("https://jsonplaceholder.typicode.com/posts?userId="+a.id)
       console.log(data);
       
       setPosts(data)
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
        {posts.map((posts)=>(
            <tr>
                <td>{posts.id}</td>
                <td>{posts.title}</td>
            </tr>
        ))}
    </tbody>
</table>


    </div>
  )
}

export default Posts