import { useState } from 'react'

import './App.css';
import { Stage, Layer,  Circle} from 'react-konva';

import Bar from './Components/Bar.jsx';





 
  

function App (){

  const [no_cir,set_cir]=useState(false);

 


  return (
    <div>   

    <Bar no_cir={no_cir} set_cir={set_cir} />
   
  
    <Stage width={window.innerWidth} height={window.innerHeight}>
      <Layer>
        {no_cir && <Circle x={100} y={100} radius={50} fill="red" draggable />}

        
      </Layer>
    </Stage>

    </div>
  );
};

export default App

