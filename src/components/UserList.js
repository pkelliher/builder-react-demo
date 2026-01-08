import React, { useState, useEffect } from 'react';
import UserCard from './UserCard';

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchUsers = () => {
    setLoading(true);
    fetch('https://randomuser.me/api/?results=5')
      .then(res => res.json())
      .then(data => setUsers(data.results))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  };

  // Fetch users on first render
  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div>
      <h2>Users</h2>
      <button onClick={fetchUsers} disabled={loading}>
        {loading ? 'Loading...' : 'Refresh Users'}
      </button>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {users.map((user, index) => (
          <UserCard key={index} user={user} />
        ))}
      </ul>
    </div>
  );
}

export default UserList;

