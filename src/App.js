import React, { useEffect, useState } from 'react';
import UserForm from './UserForm';
import UserList from './UserList';
import './App.css';
function App() {

  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    const res = await fetch('http://localhost:8083/users/all');
    const data = await res.json();
    setUsers(data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);
  return (
  <div className="container">
    <h1>User Management</h1>

    <UserForm fetchUsers={fetchUsers} />
    <UserList users={users} fetchUsers={fetchUsers} />
  </div>
);
}

export default App;