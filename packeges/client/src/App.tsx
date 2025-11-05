import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('/api/hello')
      .then((response) => response.json())
      .then((data) => setMessage(data.message))
      .catch((error) => console.error("Error fetching message:", error));
  }, []);
  return (
    <>
      <h1>Fullstack Ai powered app</h1>
      <p>{message}</p>
    </>
  );
}

export default App;
