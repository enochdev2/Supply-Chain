import { useState } from 'react';
import { contract } from '../lib/contract';
import { ethers } from 'ethers';

export default function FarmerDashboard() {
  const [batchId, setBatchId] = useState<number | null>(null);
  const [productIds, setProductIds] = useState<number[]>([]);
  const [products, setProducts] = useState<any[]>([]); // To store fetched product details

  // Create a new batch of products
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

  // Fetch product details for the current batch
  const fetchProducts = async () => {
    if (!batchId) return;
    try {
      const ids = await contract.getProductIdsByBatch(batchId);
      setProductIds(ids.map((id: any) => id.toNumber()));

      // Fetch product details for each product ID
      const productDetails = await Promise.all(
        ids.map(async (id: any) => {
          const product = await contract.products(id);
          return product;
        })
      );
      setProducts(productDetails);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  // Handle sell to retailer
  const sellToRetailer = async (productId: number, retailerAddress: string) => {
    try {
      const tx = await contract.sellProductToRetailer(productId, retailerAddress);
      await tx.wait();
      alert('Product sold to retailer!');
    } catch (error) {
      console.error("Error selling product to retailer:", error);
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

          {/* Button to fetch products for the current batch */}
          <button
            onClick={fetchProducts}
            className="mt-2 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
          >
            Fetch Products
          </button>
        </div>
      )}

      {/* Display fetched products */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        {products.map((product, idx) => (
          <div
            key={idx}
            className="bg-black/30 backdrop-blur-md border border-white/20 text-white p-6 rounded-2xl shadow-lg space-y-3 m-4 w-[300px]"
          >
            <h3 className="text-2xl font-bold">{product.details.name}</h3>
            <p className="text-gray-300">{product.details.description}</p>
            <p className="text-gray-400">
              Quantity: {product.details.quantity} {product.details.unit}
            </p>
            <p className="text-gray-400">
              Price: {ethers.formatEther(product.details.price)} ETH
            </p>
            <input
              type="text"
              placeholder="Retailer address"
              id={`retailer-${product.id}`}
              className="border border-white/30 bg-black/20 text-white placeholder-gray-400 px-2 py-1 rounded-md w-4/5 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              onClick={() =>
                sellToRetailer(
                  product.id,
                  (document.getElementById(`retailer-${product.id}`) as HTMLInputElement).value
                )
              }
              className="mt-3 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg w-full transition-all"
            >
              Sell to Retailer
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
