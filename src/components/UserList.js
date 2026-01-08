import React from "react";

export default function UserList({ users }) {
  return (
    <div style={{ marginTop: "2rem" }}>
      <h2>Users</h2>
      <ul>
        {users.map(user => (
          <li key={user.id || user.email}>
            {user.name || user.email} <br />
            {user.username && <small>@{user.username}</small>}
          </li>
        ))}
      </ul>
    </div>
  );
}
