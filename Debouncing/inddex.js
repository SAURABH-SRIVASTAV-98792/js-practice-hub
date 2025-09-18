// let timer;
// function searchSomething(query) {
//   clearTimeout(timer); // reset timer every key press
//   timer = setTimeout(() => {
//     console.log("Searching for:", query);
//   }, 1000); // wait 1 second after user stops typing
// }

// // Simulating typing
// searchSomething("a"); 
// searchSomething("ap"); 
// searchSomething("app"); 
// // Only runs once: "Searching for: app"
import { useState, useEffect } from "react";

function App() {
  const [query, setQuery] = useState("");   // what user types
  const [debouncedQuery, setDebouncedQuery] = useState(""); // after debounce

  useEffect(() => {
    // setup timer
    const timer = setTimeout(() => {
      setDebouncedQuery(query); // update after 1 sec pause
    }, 1000);

    // cleanup: clear old timer if user keeps typing
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>🔍 Debounced Search</h2>
      <input
        type="text"
        placeholder="Type to search..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <p>⏳ Typing: {query}</p>
      <p>✅ Searched (after debounce): {debouncedQuery}</p>
    </div>
  );
}

export default App;
