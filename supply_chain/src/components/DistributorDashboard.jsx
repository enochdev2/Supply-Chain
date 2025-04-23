import React, { useEffect, useState } from "react";
import { ethers } from "ethers";
import SupplyChainABI from "../../abis/SupplyChain.json";

const contractAddress = "YOUR_CONTRACT_ADDRESS_HERE";

const DistributorDashboard: React.FC = () => {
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
        if (product.owner.toLowerCase() === account.toLowerCase() && product.ownerType === 1) {
          myProducts.push({ id, ...product });
        }
      }

      setProducts(myProducts);
    } catch (error) {
      console.error("Error loading products:", error);
    }
  };

  const sellToRetailer = async (productId: number, retailerAddress: string) => {
    try {
      if (!window.ethereum) return alert("Please install MetaMask");

      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();
      const contract = new ethers.Contract(contractAddress, SupplyChainABI, signer);

      const tx = await contract.sellSingleToRetailer(productId, retailerAddress);
      await tx.wait();
      alert("Product sold to retailer!");
      loadProducts();
    } catch (error) {
      console.error("Sell error:", error);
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
    <div className="distributor-dashboard">
      <h2>Distributor Dashboard</h2>
      <p>Connected as: {account}</p>
      <div className="products">
        {products.length === 0 ? (
          <p>No products assigned to this distributor.</p>
        ) : (
          products.map((product, idx) => (
            <div key={idx} className="product-card">
              <h3>{product.details.name}</h3>
              <p>Description: {product.details.description}</p>
              <p>Quantity: {product.details.quantity} {product.details.unit}</p>
              <p>Price: {ethers.utils.formatEther(product.details.price)} ETH</p>
              <input
                type="text"
                placeholder="Retailer address"
                id={`retailer-${product.id}`}
              />
              <button
                onClick={() =>
                  sellToRetailer(
                    product.id,
                    (document.getElementById(`retailer-${product.id}`) as HTMLInputElement)
                      .value
                  )
                }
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

export default DistributorDashboard;
