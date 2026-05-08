"use client"

import { useParams } from "next/navigation";
import { dummytodos } from "../data";

export default function slug () {
    const param = useParams();
    const item = dummytodos.find((d) => d.id === parseInt(param.slug));
    return (
        <div>
            <h1>{item.text}</h1>
            <p>{param.slug}</p>
        </div>
        
        
    )
}