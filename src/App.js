import { useState } from 'react';
import Login from './pages/Login';
import Register from './pages/Register';
import Courses from './pages/Courses';

export default function App() {
  const [token,setToken]=useState(null);
  return token ? <Courses token={token}/> : (<><Register/><Login onLogin={setToken}/></>);
}
