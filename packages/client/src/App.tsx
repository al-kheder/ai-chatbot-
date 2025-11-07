import { useEffect, useState } from 'react';
import { Button } from './components/ui/button';

function App() {
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetch('/api/hello')
            .then((response) => response.json())
            .then((data) => setMessage(data.message))
            .catch((error) => console.error('Error fetching message:', error));
    }, []);
    return (
        <div className="p-4">
            <h1
                draggable={true}
                className="text-4xl font-bold border-4 border-amber-500"
            >
                Fullstack Ai powered app
            </h1>
            <p className="text-lg">{message}</p>
            <p className="text-lg">{message}</p>
            <Button>Click me</Button>
        </div>
    );
}

export default App;
