import React, { useState } from "react";

function App() {
  // Step 1: Create a list of items (names)
  const students = ["Vandana", "Hyma", "Charisma", "Kavya", "Mounika"];

  // Step 2: Create state for search term
  const [search, setSearch] = useState("");

  // Step 3: Filter items based on search input
  const filteredStudents = students.filter((student) =>
    student.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Search Filter Example</h1>

      {/* Step 4: Input field */}
      <input
        type="text"
        placeholder="Search student..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "10px", marginBottom: "20px" }}
      />

      {/* Step 5: Render filtered list */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {filteredStudents.map((student, index) => (
          <li key={index} style={{ padding: "5px" }}>
            {student}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;