
import {useState} from 'react';
import "./Bar.css";
import { FaPencil, FaSquare, FaCircle } from "react-icons/fa6";




function Bar({ selectedTool, setSelectedTool }) {



  return (

    
     <div className="toolbar">

      <button onClick={ ()=>{
        setSelectedTool("pencil");
        
        
      }}><FaPencil /></button>


      <button ><FaSquare /></button>
      <button><FaCircle /></button>

    </div>
  );
}

export default Bar;