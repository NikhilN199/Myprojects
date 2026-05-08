"use client"

import { useEffect, useState } from "react";



export default function posts () {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState (true);
    const [error, setError] = useState (null); 

    useEffect(()=> {
        
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(json => setData(json))

        },[]

    )

    return (
        <div>
      {data.map(post => (
        <a href={`/posts/${post.id}`} key={post.id}>{post.title}</a>
      ))}
    </div>
        
    )
}