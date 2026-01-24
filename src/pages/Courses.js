import { useEffect,useState } from 'react';
import { getCourses } from '../services/api';

export default function Courses({token}) {
  const [courses,setCourses]=useState([]);
  useEffect(()=>{getCourses(token).then(setCourses)},[token]);
  return(<ul>{courses.map(c=><li key={c.id}>{c.title}</li>)}</ul>);
}
