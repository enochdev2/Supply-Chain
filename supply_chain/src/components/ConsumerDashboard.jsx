import React, { useEffect, useState } from "react";
import { ethers } from "ethers";
import SupplyChainABI from "../../abis/SupplyChain.json";

const contractAddress = "YOUR_CONTRACT_ADDRESS_HERE";

const ConsumerDashboard: React.FC = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [account, setAccount] = useState<string>("");

  const loadProducts = async () => {
    try {
      if (!window.ethereum) return alert("Please install MetaMask");

      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();
      const contract = new ethers.Contract(contractAddress, SupplyChainABI, signer);

      const productIds: number[] = await contract.getAllProductIds();
      const myProducts = [];

      for (const id of productIds) {
        const product = await contract.products(id);
        if (product.owner.toLowerCase() === account.toLowerCase() && product.ownerType === 3) {
          myProducts.push({ id, ...product });
        }
      }

      setProducts(myProducts);
    } catch (error) {
      console.error("Error loading products:", error);
    }
  };

  const buyProduct = async (productId: number, price: string) => {
    try {
      if (!window.ethereum) return alert("Please install MetaMask");

      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();
      const contract = new ethers.Contract(contractAddress, SupplyChainABI, signer);

      const tx = await contract.buyFromRetailer(productId, {
        value: ethers.utils.parseEther(price),
      });
      await tx.wait();
      alert("Purchase successful!");
      loadProducts();
    } catch (error) {
      console.error("Purchase error:", error);
    }
  };

  useEffect(() => {
    const init = async () => {
      const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
      setAccount(accounts[0]);
      loadProducts();
    };
    init();
  }, []);

  return (
    <div className="consumer-dashboard">
      <h2>Consumer Dashboard</h2>
      <p>Connected as: {account}</p>
      <div className="products">
        {products.length === 0 ? (
          <p>You haven’t purchased any products yet.</p>
        ) : (
          products.map((product, idx) => (
            <div key={idx} className="product-card">
              <h3>{product.details.name}</h3>
              <p>Description: {product.details.description}</p>
              <p>Quantity: {product.details.quantity} {product.details.unit}</p>
              <p>Price: {ethers.utils.formatEther(product.details.price)} ETH</p>
              <button
                onClick={() =>
                  buyProduct(product.id, ethers.utils.formatEther(product.details.price))
                }
              >
                Buy from Retailer
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ConsumerDashboard;
