import { useEffect, useState } from "react";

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
      <h1 className="text-4xl font-bold border-4 border-amber-500">Fullstack Ai powered app</h1>
      <p className="text-lg">{message}</p>
    </>
  );
}

export default App;
