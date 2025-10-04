import { useState, useEffect } from 'react';

export default function HomePage() {
  // State to store the message fetched from the backend
  const [message, setMessage] = useState('Loading...');

  // useEffect hook to fetch data when the component mounts
  useEffect(() => {
    // Define the async function to fetch data
    const fetchData = async () => {
      try {
        // Fetch data from the FastAPI backend endpoint
        // NOTE: The URL must match where your FastAPI server is running.
        const response = await fetch('http://127.0.0.1:8000/');
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Update the state with the message from the backend
        setMessage(`Message from backend: ${data.message}`);

      } catch (error) {
        console.error("Could not fetch data from backend:", error);
        setMessage("Failed to connect to the backend.");
      }
    };

    // Call the fetch function
    fetchData();
  }, []); // The empty dependency array [] means this effect runs once when the component mounts

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      height: '100vh', 
      backgroundColor: '#1a1a1a', 
      color: '#e0e0e0',
      fontFamily: 'Inter, sans-serif',
      fontSize: '2rem'
    }}>
      <h1>{message}</h1>
    </div>
  );
}