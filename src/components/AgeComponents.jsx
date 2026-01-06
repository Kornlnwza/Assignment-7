import { useState } from "react"
import "./AgeComponents.css"
function AgeComponets(){
      const [data,setData]= useState([
    {id:1,name:"เฮง",gender:"ชาย"},
    {id:2,name:"เสก",gender:"ชาย"},
    {id:3,name:"กร",gender:"ชาย"},
    {id:4,name:"บอส",gender:"ชาย"}
  ])
  const [show,setShow]= useState(true)

  console.table(data)
    const name = "Hello"
  const [age,setAge] = useState(20)

    function add(){
    setAge(age+1)
  }
  function Subtract(){
    setAge(age-1)
  }
  const myStyle={
    color:"orange",
    fontSize:"30px"
  }
    return(
        <div className="container">
    <div className="header">
  <h2> ไม่บอกกกกกกกกกกก = {name}</h2>
  <p>eiei</p>
    </div>
    
        <div className="controls">      
  <h2>อายุ = {age}</h2>
  <button onClick={add}>เพิ่ม</button>
  <button onClick={Subtract}>ลด</button>
    
        <h1 style={myStyle}>จำนวนประชากร {data.length}</h1>
          <button onClick={()=>setShow(!show)}>{show? "ซ่อน":"แสดง"}</button>
          </div>
  <ul>
    {show && data.map((item) => (
      <li key={item.id}  style={{borderStyle:"solid",borderColor:"orange"}}>{item.id} <p>{item.name}</p>  <>{item.gender}</> </li>
    ))}
  </ul>

        </div>
    )
}
export default AgeComponets