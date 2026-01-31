'use client'

import { useState } from 'react';
import api from '../../lib/axios';
import { useRouter } from 'next/navigation';

export default function Login() {
  const router = useRouter();
  const [form,setForm] = useState({email:'',password:''});
  const [error,setError] = useState('');

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await api.post('/login',form);
      localStorage.setItem('token', res.data.token);
      router.push('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong');
    }
  }

  return (
    <div className="flex justify-center items-center h-screen">
      <form onSubmit={handleSubmit} className="p-6 bg-white shadow-md rounded w-96">
        <h1 className="text-xl font-bold mb-4">Login</h1>
        {error && <p className="text-red-500">{error}</p>}
        <input placeholder="Email" className="w-full p-2 border mb-2"
               value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
        <input type="password" placeholder="Password" className="w-full p-2 border mb-2"
               value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>
        <button className="bg-blue-500 text-white p-2 w-full rounded">Login</button>
      </form>
    </div>
  )
}