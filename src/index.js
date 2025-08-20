import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import "./style.css";
import Headercom from './header';
import Items from './listedItems';
import contextCom from './context4list';

const App = ()=>{

  let [taskArr,setTaskArr] = useState(
    [
      
  //     {
  //   id:1,
  //   title:"task 1",
  //   done:false
  // },
  // {
  //   id:2,
  //   title:"task 2",
  //   done:true
  // },
  // {
  //   id:3,
  //   title:"task 3",
  //   done:false
  // }

])

  return(
    
    <contextCom.Provider value={{
      taskArr,setTaskArr
    }}>
     <div className='main'>
       <Headercom/>
       <hr/>
       <Items/>
     </div>
     </contextCom.Provider>
  )
}


ReactDOM.createRoot(document.getElementById("root")).render(<App/>)

