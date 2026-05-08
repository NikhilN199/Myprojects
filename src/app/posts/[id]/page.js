"use client"
import { useParams } from "next/navigation"
import { useState, useEffect } from "react";

export default function page () {

    const [data, setData] = useState({});

    const params = useParams ();
     useEffect(()=> {
            
        fetch(`https://jsonplaceholder.typicode.com/posts/${params.id}`)
          .then(response => response.json())
          .then(json => setData(json))
    
            },[]
    
        );
    
    return (
        <div>
            <h1>{data.title}</h1>
            <p>{data.body}</p>
        </div>
        
    )
}