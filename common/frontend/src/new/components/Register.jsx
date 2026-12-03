import React, { useState } from 'react';
import './Register.css';

const Register = () => {
  //itt ugrik a majom a vízbe
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('/api/reg', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(data.message);
        setEmail('');
        setUsername('');
        setPassword('');
      } else {
        setMessage(data.message || data.error || 'Registration failed');
      }
    } catch (err) {
      console.error(err);
      setMessage('Could not connect to the server.');
    }
  };

  return (
    <div id='register-card'>
      <h1>Register</h1>
      <form id='form' onSubmit={handleSubmit}>
        <p><b>Email address</b></p>
        <input 
          type="email" 
          placeholder="jack@email.hu"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        /><br/><br/>

        <p><b>Username</b></p>
        <input 
          type="text" 
          placeholder="PepperJack2007"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        /><br/><br/>

        <p><b>Password</b></p>
        <input 
          type="password" 
          placeholder="password123"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        /><br/><br/><br/>

        <button type="submit">Register</button>

        {message && <p style={{ marginTop: '15px' }}>{message}</p>}
      </form>
    </div>
  );
};

export default Register;
