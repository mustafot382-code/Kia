import axios from "axios"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import type { albumss } from "../types/index"

function Albums() {
  
  
  const a=useParams()
  const [albums,setalbums]=useState<albumss[]>([])


  useEffect(()=>{
    getalbums()
  },[])

  const getalbums=async()=>{
    try{
        const {data}=await axios.get("https://jsonplaceholder.typicode.com/albums?userId="+a.id)
        console.log(data);

        setalbums(data)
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
            {albums.map((album)=>(
                <tr>
                    <td>{album.id}</td>
                    <td>{album.title }</td>
                </tr>
            ))}
        </tbody>
    </table>

    </div>
  )
}

export default Albums
