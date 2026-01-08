import { useState, useEffect } from "react";

export default function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock API: fetch users from JSONPlaceholder
    fetch("https://jsonplaceholder.typicode.com/users?_limit=5")
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const addUser = (user) => {
    setUsers(prev => [...prev, user]);
  };

  return { users, loading, addUser };
}
