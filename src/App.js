import React, { useEffect, useState } from 'react';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    const res = await fetch('https://randomuser.me/api/?results=5');
    const data = await res.json();
    setUsers(data.results);
    setLoading(false);
  };

  return (
    <div style={{ padding: 32, fontFamily: 'Arial' }}>
      <h1>Builder.io Demo App</h1>
      <p>This app demonstrates React hooks and API fetching.</p>

      <button onClick={fetchUsers}>Refresh Users</button>

      {loading && <p>Loading...</p>}

      <ul>
        {users.map(user => (
          <li key={user.login.uuid}>
            {user.name.first} {user.name.last}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
