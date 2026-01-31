import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import api from '../lib/axios'

export default function AdminPanel() {
  const queryClient = useQueryClient()
  const [newProduct, setNewProduct] = useState({name:'',price:''})

  const { data: products = [], isLoading, error } = useQuery(['products'], async () => {
    const res = await api.get('/products', {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    })
    return res.data
  })

  const addProduct = useMutation(
    async () => {
      await api.post('/products', newProduct, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      })
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['products'])
        setNewProduct({name:'',price:''})
      }
    }
  )

  const deleteProduct = useMutation(
    async (id) => {
      await api.delete(`/products/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      })
    },
    {
      onSuccess: () => queryClient.invalidateQueries(['products'])
    }
  )

  if(isLoading) return <p>Loading...</p>
  if(error) return <p>Error loading products: {error.message}</p>

  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold mb-4">Manage Products</h2>
      
      {/* Add Product */}
      <div className="mb-4 flex gap-2">
        <input placeholder="Name" className="border p-2" 
               value={newProduct.name} onChange={e=>setNewProduct({...newProduct,name:e.target.value})}/>
        <input placeholder="Price" type="number" className="border p-2" 
               value={newProduct.price} onChange={e=>setNewProduct({...newProduct,price:e.target.value})}/>
        <button onClick={()=>addProduct.mutate()} className="bg-green-500 text-white p-2 rounded">Add</button>
      </div>

      {/* List Products */}
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Price</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td className="p-2 border">{p.id}</td>
              <td className="p-2 border">{p.name}</td>
              <td className="p-2 border">{p.price}</td>
              <td className="p-2 border">
                <button onClick={()=>deleteProduct.mutate(p.id)} className="bg-red-500 text-white p-1 rounded">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
