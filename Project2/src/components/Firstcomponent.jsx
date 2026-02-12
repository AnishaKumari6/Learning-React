import React, { useState } from "react";
function profile(){
    const[name,setName]=useState("");
    const[students,setStudents]=useState([]);
    function addstudent(){
        if(name.trim()==="") return;
        setStudents([...students,name]);
        setName("");
    }
    return(
        <div>
            <h1>Student List</h1>
            <input type="text"
            value={name} 
            onChange={(e)=>setName(e.target.value)} />
            <button onClick={addstudent} className="btn1">
            ADD STUDENT
        </button>

        <ul>
            {students.map((student, index) => (
            <li key={index}>{student}</li>
            ))}
        </ul>


        </div>
    )
}
export default profile;