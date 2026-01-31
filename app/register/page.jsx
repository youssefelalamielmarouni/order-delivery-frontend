'use client'

import { useState } from 'react';
import api from '../../lib/axios';
import { useRouter } from 'next/navigation';

export default function Register() {
  const router = useRouter();
  const [form, setForm] = useState({name:'',email:'',password:'',role:'client'});
  const [error, setError] = useState('');

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await api.post('/register', form);
      localStorage.setItem('token', res.data.token);
      router.push('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong');
    }
  }

  return (
    <div className="flex justify-center items-center h-screen">
      <form onSubmit={handleSubmit} className="p-6 bg-white shadow-md rounded w-96">
        <h1 className="text-xl font-bold mb-4">Register</h1>
        {error && <p className="text-red-500">{error}</p>}
        <input placeholder="Name" className="w-full p-2 border mb-2" 
               value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
        <input placeholder="Email" className="w-full p-2 border mb-2" 
               value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
        <input type="password" placeholder="Password" className="w-full p-2 border mb-2" 
               value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>
        <select className="w-full p-2 border mb-2" value={form.role} 
                onChange={e=>setForm({...form,role:e.target.value})}>
          <option value="client">Client</option>
          <option value="delivery">Delivery</option>
          <option value="admin">Admin</option>
        </select>
        <button className="bg-blue-500 text-white p-2 w-full rounded">Register</button>
      </form>
    </div>
  )
}