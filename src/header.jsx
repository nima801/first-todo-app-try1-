import React, { useContext, useState } from "react";
import ReactDOM from "react-dom/client";
import contextCom from "./context4list";


let Headercom = ()=>{
    let [enteredTask,setEnteredTask] = useState("")
    let context = useContext(contextCom)

    let handleAddItem = (e)=>{
        setEnteredTask(e.target.value)
    }


    let handleUseItem = (e)=>{
        e.preventDefault();
        if(enteredTask.length){
            let newId = context.taskArr.length;
            context.setTaskArr([...context.taskArr,{
            id: newId,
            title: `${enteredTask}`,
            done: false
        }])
        }
        
        
    }

 return(
    <>

        <h1 style={{textAlign:"center"}}>What do you want to do?</h1>
        <div className="form-part">
            <form onSubmit={handleUseItem}>
                <input value={enteredTask} onChange={handleAddItem} type="text" placeholder="Enter to do plan..."/>
                <button type="submit">Submit</button>
            </form>
        </div>
    </>
 )
}

export default Headercom;