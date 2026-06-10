
import React from "react";
    function ChildComponent(props){
    console.log("child component is rendering.....")
    return(
        <div>
         <button onClick={props.handleClick}> 
            {props.buttonName}
            
         </button>
        </div>
    )
}

export default React.memo( ChildComponent);