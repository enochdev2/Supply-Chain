import { useState, useEffect } from 'react'
import { useAccount, useSigner } from 'wagmi'
import { contract } from '../../lib/contract'
import { ethers } from 'ethers'
import { Button } from '@/components/ui/button'
import ProductCard from '@/components/ProductCard'

export default function FarmerDashboard() {
  const { address } = useAccount()
  const [batchId, setBatchId] = useState<number | null>(null)
  const [productIds, setProductIds] = useState<number[]>([])

  const createBatch = async () => {
    const tx = await contract.createBatch()
    const receipt = await tx.wait()
    const batchEvent = receipt.events.find(e => e.event === 'CreateBatch')
    setBatchId(batchEvent.args.batchId.toNumber())
  }

  const fetchProducts = async () => {
    if (!batchId) return
    const ids = await contract.getProductIdsByBatch(batchId)
    setProductIds(ids.map((id: ethers.BigNumber) => id.toNumber()))
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Farmer Dashboard</h2>
      <Button onClick={createBatch}>Create New Batch</Button>

      {batchId && (
        <div className="mt-4">
          <p className="text-lg">Current Batch ID: {batchId}</p>
          <Button onClick={fetchProducts} className="mt-2">Fetch Products</Button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        {productIds.map(id => (
          <ProductCard key={id} productId={id} />
        ))}
      </div>
    </div>
  )
}
