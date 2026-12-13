
import { useState, useRef } from "react";
import "./App.css";

import { Stage, Layer, Line } from "react-konva";
import Bar from "./Components/Bar.jsx";

function App() {
  // Selected drawing tool
  const [selectedTool, setSelectedTool] = useState(null);

  // Store all completed and current lines
  const [lines, setLines] = useState([]);

  // Reference to Konva Stage
  const stageRef = useRef(null);

  // Track whether the user is drawing
  const isDrawing = useRef(false);

  // 1. Mouse Down: Start a new line
  function handleMouseDown(e) {
    if (selectedTool !== "pencil") return;

    const stage = stageRef.current;
    const position = stage.getPointerPosition();

    if (!position) return;

    isDrawing.current = true;

    setLines((prevLines) => [
      ...prevLines,
      {
        points: [position.x, position.y]
      }
    ]);
  }

  // 2. Mouse Move: Add coordinates
  function handleMouseMove() {
    if (!isDrawing.current) return;

    const stage = stageRef.current;
    const position = stage.getPointerPosition();

    if (!position) return;

    setLines((prevLines) => {
      if (prevLines.length === 0) return prevLines;

      const updatedLines = [...prevLines];

      const lastIndex = updatedLines.length - 1;
      const lastLine = updatedLines[lastIndex];

      updatedLines[lastIndex] = {
        ...lastLine,
        points: [
          ...lastLine.points,
          position.x,
          position.y
        ]
      };

      return updatedLines;
    });
  }

  // 3. Mouse Up: Stop drawing
  function handleMouseUp() {
    isDrawing.current = false;
  }

  // Touch support
  function handleTouchStart() {
    if (selectedTool !== "pencil") return;

    const stage = stageRef.current;
    const position = stage.getPointerPosition();

    if (!position) return;

    isDrawing.current = true;

    setLines((prevLines) => [
      ...prevLines,
      {
        points: [position.x, position.y]
      }
    ]);
  }

  function handleTouchMove() {
    handleMouseMove();
  }

  function handleTouchEnd() {
    handleMouseUp();
  }

  return (
    <div>
      <Bar
        selectedTool={selectedTool}
        setSelectedTool={setSelectedTool}
      />

      <Stage
        ref={stageRef}
        width={window.innerWidth}
        height={window.innerHeight}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <Layer>
          {lines.map((line, index) => (
            <Line
              key={index}
              points={line.points}
              stroke="black"
              strokeWidth={3}
              lineCap="round"
              lineJoin="round"
              tension={0}
              listening={false}
            />
          ))}
        </Layer>
      </Stage>
    </div>
  );
}

export default App;
