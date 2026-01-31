import { useEffect, useState } from 'react';
import api from '../lib/axios';
import { useRouter } from 'next/router';

export default function Dashboard() {
  const router = useRouter();
  const [user,setUser] = useState(null);

  useEffect(()=>{
    const token = localStorage.getItem('token');
    if(!token) router.push('/login');
    api.get('/user', { headers:{ Authorization:`Bearer ${token}` }})
      .then(res => setUser(res.data))
      .catch(()=>router.push('/login'));
  },[]);

  if(!user) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Dashboard ({user.role})</h1>
      {user.role === 'admin' && <AdminPanel />}
      {user.role === 'client' && <ClientPanel />}
      {user.role === 'delivery' && <DeliveryPanel />}
    </div>
  )
}
