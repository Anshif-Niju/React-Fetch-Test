import { useState, useEffect } from 'react'
import './App.css'

function App() {

const [data,setData]=useState([])

useEffect(()=>{

fetch("https://dummyjson.com/quotes")
.then(raw=>raw.json())
.then(data=>{
const firstTen=data.quotes.slice(0,10)
setData(firstTen)
})


},[])

  return (
    <>
   <div className="app" style={{ backgroundColor: "green" }}>
      {data.map((item, index) => (
        <h1 key={index}>{item.quote}</h1>
      ))}
    </div>
      
    </>
  )
}

export default App
