import { useState } from 'react';
import { login } from '../services/api';

export default function Login({ onLogin }) {
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');

  const submit = async e => {
    e.preventDefault();
    const data = await login({email,password});
    if(data.token) onLogin(data.token);
  };

  return(
    <form onSubmit={submit}>
      <input placeholder='Email' onChange={e=>setEmail(e.target.value)}/>
      <input type='password' placeholder='Password' onChange={e=>setPassword(e.target.value)}/>
      <button>Login</button>
    </form>
  );
}
