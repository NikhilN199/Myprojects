"use client";

import { useState, useEffect, useReducer } from 'react';

export default function ClientComponent() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false; // Prevents race conditions

    async function fetchData() {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/todos');
        if (!res.ok) throw new Error('Failed to fetch');
        const json = await res.json();
        
        if (!ignore) {
          setData(json);
          setLoading(false);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
          setLoading(false);
        }
      }
    }

    fetchData();

    // Cleanup function
    return () => { ignore = true; };
  }, []); // Empty array ensures it only runs on mount

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return <div>{JSON.stringify(data)}</div>;
}
