import React, { useState } from "react";

const Bgchange=()=>{
    const[backgroundColor,setBackgroundColor]=useState("red")
    const[text,setText]=useState("Click")
    const colorchange=()=>{
    setBackgroundColor("purple");

       setText("Clicked!!")
    }
    const back=()=>{
       setBackgroundColor("red");
       setText("Click")
    }
return(
    <>
    <div style={{backgroundColor:backgroundColor}} className="box">
      <button onClick={colorchange} onDoubleClick={back}>{text}</button>
    </div>
    </>
)
}
export default Bgchange;