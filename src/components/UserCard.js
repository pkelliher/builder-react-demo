import React from 'react';

function UserCard({ user }) {
  return (
    <li>
      <img src={user.picture.thumbnail} alt="avatar" />
      {user.name.first} {user.name.last}
    </li>
  );
}

export default UserCard;
