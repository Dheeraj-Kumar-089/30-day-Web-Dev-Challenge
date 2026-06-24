
import { React, useState } from 'react';
import '../style/form.scss';
import { Link, useNavigate } from 'react-router';
import axios from 'axios';
import { useAuth } from '../hooks/useAuth';

const Login = () => {



  const [username, setUsername] = useState("");
  // const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { handleLogin, loading,user } = useAuth();

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    await handleLogin(username, password);
    navigate("/");

  }

  if (loading) {
    return (
      <h1>Loading...</h1>
    );
  }


  return (
    <main>
      <div className="form-container">
        <h1>Login</h1>
        <form onSubmit={handleSubmit}>
          <input
            onInput={(e) => { setUsername(e.target.value); }}
            type="text"
            name='username'
            placeholder='Enter username' />
          <input
            onInput={(e) => { setPassword(e.target.value); }}
            type="password"
            name='passowrd'
            placeholder='Enter passowrd' />
          <button className="button primary-button" type='submit'>Login</button>
        </form>
        <p>Don't have an account? <Link to="/register">Register</Link> </p>
      </div>
    </main>
  );
};

export default Login

