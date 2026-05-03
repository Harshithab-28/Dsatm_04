import React, { useState } from 'react';

function UserForm({ fetchUsers }) {

  const [id, setId] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    const user = { id, name, email, password };

    await fetch('http://localhost:8083/users/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(user)
    });

    fetchUsers();

    setId('');
    setName('');
    setEmail('');
    setPassword('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add User</h2>

      <input placeholder="ID" value={id} onChange={e => setId(e.target.value)} required />
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
      <input placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />

      <button type="submit">Add</button>
    </form>
  );
}

export default UserForm;