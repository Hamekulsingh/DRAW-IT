
import {useState} from 'react';
import "./Bar.css";
import { FaPencil, FaSquare, FaCircle } from "react-icons/fa6";





function Bar( {set_cir, no_cir }) {



  return (

    
     <div className="toolbar">

      <button><FaPencil /></button>
      <button><FaSquare /></button>
      <button onClick={()=>{
        set_cir(!no_cir);
      }}><FaCircle /></button>

    </div>
  );
}

export default Bar;