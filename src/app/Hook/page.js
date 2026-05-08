"use client"
import styles from "./page.css";
import { useState, useEffect } from "react";

const Animal= [
    {
        img : "dog.jpg",
        type : "Dog"
    },

    {
        img : "cat.jpg",
        type: "Cat"
    },

    {
        img : "horse.jpg",
        type : "Horse"
    }
]

const Bird= [
    
    {
        img1 : "pigeon.jpg",
        type1 : "Pigeon"
    },

    {
        img1 : "parrot.jpg",
        type1 : "Parrot"
    },

    {
        img1 : "sparrow.jpg",
        type1 : "Sparrow"
    }
]

export default function Hook() {
    const [animal,setAnimal] = useState(true);
    const [color,setColor] = useState("red");
    const [number,setNumber] = useState(0);
    const [place,setPlace] = useState("Kerala");
    const [count,setCount] = useState(0);
    const [firstname,setFirstname] = useState("");
    const [lastname,setLastname] = useState("");
    const [todos,setTodos] = useState(null);
    const [food,setFood] = useState("Icecream")
    const [car,setCar] = useState ("Mercedes")
    const [state,setState] = useState (true);

    function multiply(){setCount(()=>number*2)}

    useEffect(multiply,[number]);
    useEffect( ()=>{
        const fetchdata=async()=>{
            const response= await fetch('https://jsonplaceholder.typicode.com/todos');
            const data= await response.json();
            setTodos(data);
        };
        fetchdata();
    },[])

    useEffect (()=>{document.getElementById('demo').innerHTML= state ? "Kerala" : "TamilNadu"},[state])
    return (
        
        <div>
            {todos && todos.map((todo)=><TodoCard todo={todo} />)}
            <form>
                <label>Name
                    <input
                    type="text"
                    value={firstname}
                    onChange={(e)=> setFirstname(e.target.value)}>
                    </input>
                </label>
                <label>
                    <input
                    type="text"
                    value={lastname}
                    onChange={(e)=> setLastname(e.target.value)}>
                    </input>
                </label>
            </form>
            <button onClick={()=> setState(!state)}>State</button>
            <p id="demo">state</p>
            <p>First name:{firstname}</p>
            <p>Last name: {lastname}</p>
            <h4>I am from {place}</h4>
            <button onClick={()=> setPlace("TamilNadu") }>TamilNadu</button>
            <button onClick={()=> setPlace("Karnataka") }>Karnataka</button>
            <button onClick={()=> setPlace("Telangana") }>Telangana</button>
            <h4>I like {food}</h4>
            <button onClick={()=> setFood("Chocolate")}>Chocolate</button>
            <h3>Favorite car is{car}</h3>
            <button onClick={()=> setCar("Audi")}>Audi</button>
            <h3>={number}</h3>
            <p>{count}</p>
            <button onClick={()=> setNumber(number-1)}>subtract</button>
            <button onClick={()=> setNumber(number+1)}>add</button>
            <button onClick={()=> setNumber(0)}>clear</button>
            <h2> My favorite color is {color}!</h2>
            <button onClick={()=> setColor("blue")}>Blue</button>
            <button onClick={()=> setColor("red")}>Red</button>
            <button onClick={()=> setColor("yellow")}>Yellow</button>
            <button onClick={()=> setColor("green")}>Green</button>
            <h1>Animal Name</h1>
            
            
           
            <button onClick={()=>setAnimal(true)}>Animal</button>
            <button onClick={()=>setAnimal(false)}>Bird</button>
            {animal ? 
                Animal.map((img)=>(<Card key={img.type} data={img} />))
            :  
                Bird.map((img1)=>(<Card1 key={img1.type1} data={img1}/>))
            }
        </div>
    )
    
    
}

function Card ({data}) {
    return (
        <div className="Animal">
            <img className="Img" src={data.img} ></img>
            <p className="type">{data.type}</p>
        </div>
    )
}

function Card1 ({data}) {
    return (
        <div className="Bird">
            <img className="Img1" src={data.img1} ></img>
            <p className="type1">{data.type1}</p>
        </div>
    )
}

function TodoCard({todo}){
    return (
        <div>
            <h1>{todo.title}</h1>
            <p>{todo.completed}</p>
        </div>
    )
}