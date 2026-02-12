import { useState } from "react";

export default function PropsProj({ student }) {
  const [showStudents, setShowStudents] = useState(false);

  return (
    <div>
      <h1>Student Details:</h1>

      <button onClick={() => setShowStudents(true)}>
        CLICK
      </button>

      {showStudents &&
        student.map((s, index) => (
          <p key={index}>
            Name: {s.name}, Roll: {s.roll}
            
          </p>
        ))
      }
    </div>
  );
}
