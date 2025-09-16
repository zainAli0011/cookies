'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [cookies, setCookies] = useState([]);
  const [newCookie, setNewCookie] = useState('');

  useEffect(() => {
    fetchCookies();
  }, []);

  const fetchCookies = async () => {
    try {
      const response = await fetch('/api/cookies');
      const data = await response.json();
      setCookies(data);
    } catch (error) {
      console.error('Failed to fetch cookies:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/cookies', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          cookie: newCookie,
          timestamp: new Date().toISOString()
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to store cookie');
      }

      setNewCookie('');
      fetchCookies(); // Refresh the list
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to store cookie');
    }
  };

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">Cookie Storage</h1>
      
      {/* Add Cookie Form */}
      <form onSubmit={handleSubmit} className="mb-8">
        <div className="flex gap-4">
          <input
            type="text"
            value={newCookie}
            onChange={(e) => setNewCookie(e.target.value)}
            placeholder="Enter a cookie name"
            className="flex-1 p-2 border rounded"
            required
          />
          <button
            type="submit"
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Add Cookie
          </button>
        </div>
      </form>

      {/* Display Cookies */}
      <div className="space-y-4">
        {cookies.length === 0 ? (
          <p>No cookies stored yet.</p>
        ) : (
          cookies.map((item, index) => (
            <div key={index} className="border p-4 rounded-lg">
              <p><strong>Cookie:</strong> {item.cookie}</p>
              <p><strong>Timestamp:</strong> {new Date(item.timestamp).toLocaleString()}</p>
            </div>
          ))
        )}
      </div>
    </main>
  );
}
