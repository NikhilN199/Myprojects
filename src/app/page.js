"use client"
import Image from "next/image";
import styles from "./page.module.css";
import { useState } from "react";




const items= [ 
{
  image : "delightful-basmati-biryani-perfection_829925-325.jpg",
  type: "fhhth",
  vegnonveg: "thth"
},
{
  image : "pizza.jpg",
  type: "Pizza",
  vegnonveg: "Nonveg"
},
{
   image : "burger.jpg",
  type: "burger",
  vegnonveg: "nonveg"},
{
  image : "meals.jpeg",
  type: "meals",
  vegnonveg: "veg"
} ];

const qus= [ 
{
  question : "What is Netflix?",
  add : "+"
},

{
  question : "How much does Netflix cost?",
  add : "+"
},

{
  question : "Where can i watch?",
  add : "+"
},

{
  question : "How do I cancel?",
  add : "+"
},

{
  question : "What can I watch on Netflix?",
  add : "+"
},

{
  question : "Is Netflix good for kids?",
  add : "+"
}
];

const column=[
  {
    option : "FAQS"
  },

  {
    option : "Investor Relations"
  },

  {
    option : "Privacy"
  },

  {
    option : "Speed Test"
  },
]
export default function Home() {
 
  const [ unlocked, setUnlocked] = useState (true);
  const [ color, setColor] = useState ("black");
  return (
    <>
      <Navbarelement />
      <button onClick={()=>setUnlocked(true)}>unlocked</button>
      <button onClick={()=>setUnlocked(false)}>locked</button>
      <button onClick={()=>setColor("blue")}>blue</button>
      <a href="/puma">puma</a>
      <a href="/useeffect">
        useeffect
      </a>
      {color}
      {unlocked && <HeroSection />}
      {unlocked ? <Trendingnow />:
      <Reasons />}
      <Questions />
      <Email />
      <Footer />
      <div className="Cardsection">{
        items.map((item)=>(<Card key={item.type} data={item} />))
      }</div>
      
    </>
  );
}

function Navbarelement() {
  return (
    <p class= "Menu">Menu</p>
  )
}
function HeroSection() {
  let data= {Name:'Nikhil', 'Age': 27};
  return (
    <p class= "Hero">Hero{data.Name}{data.Age}</p>
  )
}
function Trendingnow() {
  return (
    <p class= "Trending">Trending now</p>
  )
}
function Reasons() {
  return (
    <p class='Reasons'>Reasons</p>
  )
}
function Questions() {
  return (
    <div className="Questions">
    <h1>Frequently Asked Questions</h1>
    {qus.map((question,index)=>< Dropdowns key={index} question={question}/>)}
    </div>
  )
}
function Email() {
  return (
    <p class='Email'>Email</p>
  )
}
function Footer() {
  return (
    <div className="List">
      <p>FAQS</p>
      {column.map((option,index)=>< List key={index} option={option}/>)}
    </div>
    
  )
}
function Card({data}) {
  return (
    <div className="Card"> 
      <img className="img" src={data.image}></img>
      <h4 className="tile">{data.type}</h4>
      <p className="Desc">{data.vegnonveg}</p>
    </div>
  )
}

function Dropdowns({question}) {
  return (
    <div className="dropdown">
      <p className="question">{question.question}</p>
      <p className="+">+</p>
    </div>
  )
}

function List({option}) {
  return (
    <p className="option">{option.option}</p>
  )
}