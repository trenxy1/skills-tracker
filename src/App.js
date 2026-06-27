import { useState} from "react";
function App() {
  let [skills, setSkills] = useState([]);
  let [input, setInput] = useState("");

  return (
    <div>
      <h1>My Skills Tracker</h1>
      <p>Total skills: {skills.length}</p>
      <input
      value={input}
      onChange={(e) => setInput(e.target.value)}
      placeholder="enter a skill..."
    />
    <button onClick={() => {
      setSkills([...skills, input]);
      setInput("");
    }}>Add Skill</button>
  <ul>
    {skills.map((skill, index) => (
      <li key={index}>
        {skill}
        <button onClick={() => setSkills(skills.filter((_, i) => i !== index))}>
          Delete
          </button>
        </li>
    ))}
  </ul>
 </div>
 );
}

export default App;
  
