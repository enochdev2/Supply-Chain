import React, { useEffect, useState } from 'react';
import { ethers } from 'ethers';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const CONTRACT_ADDRESS = '0xd36e4be3832ff62f8ece75bac1bca5d13e6fc061';
const ABI = [
  "function getAllBatchIds() public view returns (uint[])",
  "function getProductIdsByBatch(uint) public view returns (uint[])",
  "function products(uint) public view returns (uint batchId, uint productId, (string name, string description, string origin, uint creationDate, uint expiryDate, uint quantity, string unit, uint price) details, uint deliveryDate, uint8 state, address owner, uint8 ownerType, address[] history)"
];

export default function SupplyChainApp() {
  const [provider, setProvider] = useState(null);
  const [contract, setContract] = useState(null);
  const [batches, setBatches] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const init = async () => {
      if (window.ethereum) {
        const _provider = new ethers.providers.Web3Provider(window.ethereum);
        await _provider.send('eth_requestAccounts', []);
        const signer = _provider.getSigner();
        const _contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);
        setProvider(_provider);
        setContract(_contract);
      }
    };
    init();
  }, []);

  const fetchBatches = async () => {
    if (!contract) return;
    const batchIds = await contract.getAllBatchIds();
    setBatches(batchIds.map(b => b.toString()));
  };

  const fetchProducts = async (batchId) => {
    if (!contract) return;
    const productIds = await contract.getProductIdsByBatch(batchId);
    const productDetails = await Promise.all(
      productIds.map(async (id) => {
        const p = await contract.products(id);
        return {
          id: id.toString(),
          name: p.details.name,
          origin: p.details.origin,
          state: Object.keys({ 0: 'Farm', 1: 'Distributed', 2: 'Retail', 3: 'Sold' })[p.state],
        };
      })
    );
    setProducts(productDetails);
  };

  return (
    <main className="p-6 bg-gradient-to-r from-green-100 to-blue-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-4">SupplyChain Dashboard</h1>
      <Button onClick={fetchBatches} className="mb-4">Load Batches</Button>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {batches.map((batchId) => (
          <Card key={batchId} className="cursor-pointer hover:shadow-xl" onClick={() => fetchProducts(batchId)}>
            <CardContent>
              <h2 className="text-xl font-semibold">Batch #{batchId}</h2>
            </CardContent>
          </Card>
        ))}
      </div>

      {products.length > 0 && (
        <div className="mt-8">
          <h2 className="text-2xl font-semibold mb-2">Products in Selected Batch</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map((product) => (
              <Card key={product.id} className="border border-gray-300">
                <CardContent>
                  <h3 className="text-lg font-bold">{product.name}</h3>
                  <p><strong>Origin:</strong> {product.origin}</p>
                  <p><strong>State:</strong> {product.state}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
