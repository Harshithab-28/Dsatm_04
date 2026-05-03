import React from 'react';

function UserList({ users, fetchUsers }) {

  const handleDelete = async (id) => {
    await fetch(`http://localhost:8083/users/delete/${id}`, {
      method: 'DELETE'
    });
    fetchUsers();
  };

  return (
    <div>
      <h2>Users List</h2>

      <ul>
        {users.map(user => (
          <li key={user.id}>
            {user.name} - {user.email}
            <button onClick={() => handleDelete(user.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;