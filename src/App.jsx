// import { useCallback, useState } from "react";
// import ChildComponent from "./Compoenent/ChildComponent";
// function App(){
// const [count,setCount]= useState(0);

// const handleClick=useCallback(
//   ()=>{
//   setCount(count+1)
// },[count])
//   return(
//     <div>
//     <button onClick={handleClick}>Increment</button>
//     <h2>Count:{count}</h2>
//     <div>
//       <ChildComponent buttonName="Click me"
//       handleClick={handleClick}
//       />
//     </div>
//     </div>
//   )
// }
// export default App;

import { useState,useMemo } from "react";
 
function Hello(){
  const[count, setCount]= useState(0)
  const [text, setText] = useState("")
  const memoziedvalue=useMemo(() => { function expensiveCalculation(){
    console.log("ensensive caluculation is running");
    let result=0;
    for(let i=0; i<=10000000000; i++){
      result+=1 
    }
    return result;
     };}, [count,text])
    //  const value=expensiveCalculation();
    
  return(
    <div>
     <input type="text"
     value={text}
     onChange={(e)=> setText(e.target.value)} /> <br /><br />
    <button onClick={()=>setCount(count+1)}> Increase</button>
    <h2>Count:{count}</h2>
    <h2>Text:{text}</h2>
    </div>
  )
}
export default Hello;