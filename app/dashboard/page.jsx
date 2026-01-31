'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminPanel from '../../components/AdminPanel'
import ClientPanel from '../../components/ClientPanel'
import DeliveryPanel from '../../components/DeliveryPanel'
import api from '../../lib/axios'

export default function Dashboard() {
  const router = useRouter()
  const [user,setUser] = useState(null)

  useEffect(()=>{
    const token = localStorage.getItem('token')
    if(!token) router.push('/login')
    // Decode JWT to get user info
    const payload = JSON.parse(atob(token.split('.')[1]))
    setUser({ id: payload.sub, role: payload.role })
  },[])

  if(!user) return <p>Loading...</p>

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Dashboard ({user.role})</h1>
      {user.role==='admin' && <AdminPanel />}
      {user.role==='client' && <ClientPanel />}
      {user.role==='delivery' && <DeliveryPanel />}
    </div>
  )
}