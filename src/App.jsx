import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import './index.css'

const App=()=>{
   const users = [
    { id: 1, name: "Gopi", age: 22 },
    { id: 2, name: "Ravi", age: 24 },
    { id: 3, name: "Kiran", age: 21 },
    { id: 4, name: "Anil", age: 23 },
    { id: 5, name: "Rahul", age: 25 }
  ];
  const[search,setSearch]=useState("")
  function handleChange(event){
    setSearch(event.target.value)
  }
//let filterdata=arr.filter((item)=>item.toLocaleLowerCase()===search.toLocaleLowerCase())//if We Use Equl it wont show anything intial and will only display's when it matches but if use includes then it show all names
let filterdata=users.filter((item)=>item.name.toLowerCase().includes(search.toLowerCase()))
  return(
    <>
    <div className="bg">
      <input placeholder='Search For Data' onChange={handleChange}/>
      <ul>
        {
            filterdata.map((item,index)=>(<li key={index}>{item.name}</li>))
        }
      </ul>
    </div>
    </>
  )
}
export default App