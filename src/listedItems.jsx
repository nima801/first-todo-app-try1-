import { useContext } from "react";
import contextCom from "./context4list";
import Loader from "./loadingCom";
import { DynamicIcon } from 'lucide-react/dynamic';

let Items = ()=>{
 
    let context = useContext(contextCom);

     let changeDone = (id) => {
      context.setTaskArr(
      context.taskArr.map(t =>
        t.id === id ? { ...t, done: !t.done} : t   // یا !t.done اگه بخوای سوییچ باشه
      )
    );
  };
    if(context.taskArr.length){
        return(
        <>
            <ul>
                {context.taskArr.map(t=>{
                    return(
                        <li key={t.id} style={{background:t.done ? "green" : "transparent"}}>
                          <p style={{color:"white"}}>
                          {t.title}
                          </p>
                          <span>
                          {
                            t.done ? (
                            <DynamicIcon onClick={()=>changeDone(t.id)} name="circle-x" color="red" size={24} />

                            ) : (
                            <DynamicIcon onClick={()=>changeDone(t.id)} name="check" color="green" size={24} />
                            )
                          }
                           
                           <DynamicIcon name="trash" color="yellow" size={24} />
                          </span>
                        </li>
                    )
                })}
            </ul>
        </>
    )
 }else{
    return(
        <>
          <Loader/>
        </>
    )
 }
}
export default Items;