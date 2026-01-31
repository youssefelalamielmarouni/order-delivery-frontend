'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../lib/axios'

export default function DeliveryPanel() {
  const queryClient = useQueryClient()
  const token = localStorage.getItem('token')
  const userId = JSON.parse(atob(token.split('.')[1])).sub

  const { data: orders = [], error } = useQuery(['orders'], async ()=>{
    const res = await api.get('/orders', { headers:{ Authorization:`Bearer ${token}` }})
    return res.data.filter(o => o.delivery_id === userId)
  })

  const updateOrder = useMutation(
    async (id) => {
      await api.patch(`/orders/${id}/status`, { status:'delivered' }, { headers:{ Authorization:`Bearer ${token}` }})
    },
    { onSuccess: ()=> queryClient.invalidateQueries(['orders']) }
  )

  if(error) return <p>Error loading orders: {error.message}</p>

  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold mb-4">Assigned Orders</h2>
      {orders.map(o => (
        <div key={o.id} className="border p-2 mb-2">
          <p>ID: {o.id}</p>
          <p>Status: {o.status}</p>
          <p>Products: {o.products.map(p=>p.name).join(', ')}</p>
          {o.status !== 'delivered' && 
            <button onClick={()=>updateOrder.mutate(o.id)} className="bg-green-500 text-white p-1 rounded mt-1">
              Mark as Delivered
            </button>}
        </div>
      ))}
    </div>
  )
}
