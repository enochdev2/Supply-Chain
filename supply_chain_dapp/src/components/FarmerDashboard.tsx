import { useState } from 'react';
import { contract } from '../lib/contract'; // Assume this connects to the contract
import { ethers } from 'ethers';

export default function FarmerDashboard() {
  const [batchId, setBatchId] = useState<number | null>(1);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [origin, setOrigin] = useState('');
  const [creationDate, setCreationDate] = useState<number>(0);
  const [expiryDate, setExpiryDate] = useState<number>(0);
  const [quantities, setQuantities] = useState<number[]>([]);
  const [unit, setUnit] = useState('');
  const [price, setPrice] = useState<number>(0);

  // Create a new batch
  const createBatch = async () => {
    try {
      const tx = await contract.createBatch();
      const receipt = await tx.wait();
      const batchEvent = receipt.events.find((e: any) => e.event === 'CreateBatch');
      setBatchId(batchEvent.args.batchId.toNumber());
    } catch (error) {
      console.error("Error creating batch:", error);
    }
  };

  // Add products to the batch
  const addProductsToBatch = async () => {
    if (!batchId) return;
    try {
      const tx = await contract.addProductsToBatch(
        batchId,
        name,
        description,
        origin,
        creationDate,
        expiryDate,
        quantities,
        unit,
        ethers.parseEther(price.toString())
      );
      await tx.wait();
      alert('Products added to batch!');
    } catch (error) {
      console.error("Error adding products:", error);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Farmer Dashboard</h2>

      {/* Button to create a new batch */}
      <button
        onClick={createBatch}
        className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600"
      >
        Create New Batch
      </button>

      {batchId && (
        <div className="mt-4">
          <p className="text-lg">Current Batch ID: {batchId}</p>

          {/* Input fields for product details */}
          <div className="mt-4">
            <input
              type="text"
              placeholder="Product Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border border-gray-300 p-2 rounded-md mb-2 w-full"
            />
            <textarea
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="border border-gray-300 p-2 rounded-md mb-2 w-full"
            />
            <input
              type="text"
              placeholder="Origin"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              className="border border-gray-300 p-2 rounded-md mb-2 w-full"
            />
            <input
              type="number"
              placeholder="Creation Date (timestamp)"
              value={creationDate}
              onChange={(e) => setCreationDate(Number(e.target.value))}
              className="border border-gray-300 p-2 rounded-md mb-2 w-full"
            />
            <input
              type="number"
              placeholder="Expiry Date (timestamp)"
              value={expiryDate}
              onChange={(e) => setExpiryDate(Number(e.target.value))}
              className="border border-gray-300 p-2 rounded-md mb-2 w-full"
            />
            <input
              type="text"
              placeholder="Unit"
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="border border-gray-300 p-2 rounded-md mb-2 w-full"
            />
            <input
              type="number"
              placeholder="Price (in ETH)"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="border border-gray-300 p-2 rounded-md mb-2 w-full"
            />
            <input
              type="text"
              placeholder="Quantities (comma separated)"
              value={quantities.join(',')}
              onChange={(e) => setQuantities(e.target.value.split(',').map(Number))}
              className="border border-gray-300 p-2 rounded-md mb-2 w-full"
            />

            {/* Button to add products */}
            <button
              onClick={addProductsToBatch}
              className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
            >
              Add Products to Batch
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
