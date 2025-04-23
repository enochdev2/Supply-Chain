import React, { useEffect, useState } from "react";
import { ethers } from "ethers";
import SupplyChainABI from "../lib/SupplyChain2.json";

const contractAddress = "YOUR_CONTRACT_ADDRESS_HERE";

const RetailerDashboard: React.FC = () => {
  const [products, setProducts] = useState<any[]>([
    {
      id: 1,
      details: {
        name: "Organic Tomatoes",
        description: "Fresh organic tomatoes from Edo farm.",
        quantity: 100,
        unit: "kg",
        price: ethers.parseEther("0.05"), // 0.05 ETH
      },
      owner: "0xDistributorAddress",
      ownerType: 1, // 1 = Distributor
    },
    {
      id: 2,
      details: {
        name: "Golden Apples",
        description: "Sweet apples harvested in Jos.",
        quantity: 200,
        unit: "pcs",
        price: ethers.parseEther("0.02"),
      },
      owner: "0xDistributorAddress",
      ownerType: 1,
    },
  ]);
  const [account, setAccount] = useState<string>("");

  const loadProducts = async () => {
    try {
      if (!window.ethereum) return alert("Please install MetaMask");

      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();
      const contract = new ethers.Contract(
        contractAddress,
        SupplyChainABI,
        signer
      );

      const productIds: number[] = await contract.getAllProductIds();
      const myProducts = [];

      for (const id of productIds) {
        const product = await contract.products(id);
        if (
          product.owner.toLowerCase() === account.toLowerCase() &&
          product.ownerType === 2
        ) {
          myProducts.push({ id, ...product });
        }
      }

      setProducts(myProducts);
    } catch (error) {
      console.error("Error loading products:", error);
    }
  };

  const sellToConsumer = async (productId: number, consumerAddress: string) => {
    try {
      if (!window.ethereum) return alert("Please install MetaMask");

      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();
      const contract = new ethers.Contract(
        contractAddress,
        SupplyChainABI,
        signer
      );

      const tx = await contract.sellSingleToConsumer(
        productId,
        consumerAddress
      );
      await tx.wait();
      alert("Product sold to consumer!");
      loadProducts();
    } catch (error) {
      console.error("Sell error:", error);
    }
  };

  useEffect(() => {
    const init = async () => {
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });
      setAccount(accounts[0]);
      loadProducts();
    };
    init();
  }, []);

  return (
    <div className="retailer-dashboard">
      <h2>Retailer Dashboard</h2>
      <p>Connected as: {account}</p>
      <div className="products">
        {products.length === 0 ? (
          <p>No products assigned to this retailer.</p>
        ) : (
          products.map((product, idx) => (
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
                    (
                      document.getElementById(
                        `retailer-${product.id}`
                      ) as HTMLInputElement
                    ).value
                  )
                }
                className="mt-3 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg w-full"
              >
                Sell to Retailer
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RetailerDashboard;
