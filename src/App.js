import React, { useState } from "react";

function App() {

  const [student, setStudent] = useState({
    name: "Tejaswi",
    age: 20,
    course: "B.Tech"
  });

  const updateData = () => {
    setStudent({
      name: "Tejaswi Reddy",
      age: 21,
      course: "Computer Science"
    });
  };

  return (
    <div style={{textAlign:"center", marginTop:"50px"}}>
      <h1>React useState Object Example</h1>

      <h2>Name: {student.name}</h2>
      <h2>Age: {student.age}</h2>
      <h2>Course: {student.course}</h2>

      <button onClick={updateData}>Update Student</button>
    </div>
  );
}

export default App;