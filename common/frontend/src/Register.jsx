import React from 'react'
import './Register.css'

const Register = () => {
  return (
    <div id='register-card'>
      <h1>Register</h1>
      <form id='form'>
        <p><b>Email address</b></p>
        <input type="email" placeholder="example@example.com"/><br/><br/>
        <p><b>Username</b></p>
        <input type="text" placeholder="GameCreator01"/><br/><br/>
        <p><b>Password</b></p>
        <input type="password" placeholder="securepassword123"/><br/><br/><br/>
        <button type="submit">Register</button>
        
      </form>
    </div>
  )
}

export default Register