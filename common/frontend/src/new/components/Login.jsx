import React, { useState } from 'react';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('/api/reg/login', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(data.message);
        setEmail('');
        setPassword('');
      } else {
        setMessage(data.message || data.error || 'Login failed');
      }
    } catch (err) {
      console.error(err);
      setMessage('Could not connect to the server.');
    }
  };

  return (
    <div id='login-card'>
      <h1>Login</h1>
      <form id='form' onSubmit={handleSubmit}>
        <p><b>Email address</b></p>
        <input 
          type="email" 
          placeholder="example@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        /><br/><br/>

        <p><b>Password</b></p>
        <input 
          type="password" 
          placeholder="securepassword123"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        /><br/><br/><br/>

        <button type="submit">Login</button>

        {message && <p style={{ marginTop: '15px' }}>{message}</p>}
      </form>
    </div>
  );
};

export default Login;
