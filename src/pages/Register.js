import { useState } from 'react';
import { register } from '../services/api';

export default function Register() {
  const [name,setName]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');

  const submit=async e=>{
    e.preventDefault();
    await register({name,email,password});
    alert('Compte crÃ©Ã©, connecte-toi');
  }

  return(
    <form onSubmit={submit}>
      <input placeholder='Nom' onChange={e=>setName(e.target.value)}/>
      <input placeholder='Email' onChange={e=>setEmail(e.target.value)}/>
      <input type='password' placeholder='Password' onChange={e=>setPassword(e.target.value)}/>
      <button>S'inscrire</button>
    </form>
  );
}
