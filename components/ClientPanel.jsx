'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import api from '../lib/axios'

export default function ClientPanel() {
  const queryClient = useQueryClient()
  const [cart, setCart] = useState([])

  const { data: products = [], error: productsError } = useQuery(['products'], async ()=>{
    const res = await api.get('/products', {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    })
    return res.data
  })

  const { data: orders = [], error: ordersError } = useQuery(['orders'], async ()=>{
    const res = await api.get('/orders', {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    })
    return res.data.filter(o => o.client_id === JSON.parse(atob(localStorage.getItem('token').split('.')[1])).sub)
  })

  const createOrder = useMutation(
    async () => {
      await api.post('/orders', { products: cart }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      })
    },
    { onSuccess: ()=> queryClient.invalidateQueries(['orders']) }
  )

  if(productsError) return <p>Error loading products: {productsError.message}</p>
  if(ordersError) return <p>Error loading orders: {ordersError.message}</p>

  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold mb-4">Place Order</h2>
      
      {/* Product Selection */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {products.map(p => (
          <div key={p.id} className="border p-2">
            <p>{p.name}</p>
            <p>{p.price} MAD</p>
            <button onClick={()=>{
              const exists = cart.find(c=>c.id===p.id)
              if(exists){
                setCart(cart.map(c=>c.id===p.id?{...c,quantity:c.quantity+1}:c))
              } else setCart([...cart,{id:p.id,quantity:1}])
            }} className="bg-blue-500 text-white p-1 rounded mt-2">Add</button>
          </div>
        ))}
      </div>

      {/* Cart */}
      <div className="mb-4">
        <h3 className="font-bold">Cart</h3>
        {cart.map(c => {
          const prod = products.find(p => p.id === c.id)
          return <p key={c.id}>{prod.name} x {c.quantity}</p>
        })}
      </div>

      <button onClick={()=>createOrder.mutate()} className="bg-green-500 text-white p-2 rounded">Submit Order</button>

      {/* Orders List */}
      <div className="mt-6">
        <h3 className="font-bold mb-2">My Orders</h3>
        {orders.map(o => (
          <div key={o.id} className="border p-2 mb-2">
            <p>ID: {o.id}</p>
            <p>Status: {o.status}</p>
            <p>Products: {o.products.map(p=>p.name).join(', ')}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
