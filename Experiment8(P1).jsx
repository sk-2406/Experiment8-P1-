import React, { useState } from 'react';

function LoginForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username || !password) {
      setError('Both fields are required!');
      return;
    }
    setError('');
    console.log('Username:', username);
    console.log('Password:', password);
    // You can add further logic here (API call, redirect, etc.).
  };

  return (
    <div style={{maxWidth: 300, margin: '0 auto'}}>
      <form onSubmit={handleSubmit}>
        <h2>Login</h2>
        <div>
          <label>
            Username:
            <input
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              placeholder="Enter username"
            />
          </label>
        </div>
        <div>
          <label>
            Password:
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter password"
            />
          </label>
        </div>
        <button type="submit">Login</button>
        {error && <div style={{color: 'red', marginTop: 10}}>{error}</div>}
      </form>
    </div>
  );
}

export default LoginForm;
