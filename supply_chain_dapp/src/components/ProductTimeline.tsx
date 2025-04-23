import { useEffect, useState } from "react";
import { formatDate } from "../utils/dateFormatter"; // optional helper
import { getMovementsForProduct } from "../web3/api"; // assume web3 function

const ProductTimeline = ({ productId }) => {
  const [movements, setMovements] = useState([]);

  useEffect(() => {
    const fetchTimeline = async () => {
      try {
        const history = await getMovementsForProduct(productId);
        setMovements(history);
      } catch (error) {
        console.error("Failed to fetch product timeline:", error);
      }
    };

    if (productId) fetchTimeline();
  }, [productId]);

  return (
    <div className="bg-white p-4 shadow rounded">
      <h2 className="text-lg font-semibold mb-4">Product Timeline</h2>
      <ul className="space-y-4">
        {movements.length > 0 ? movements.map((move, index) => (
          <li key={index} className="border-l-4 border-blue-500 pl-4">
            <p className="text-sm text-gray-600">
              <span className="font-bold">{move.status}</span> <br />
              From: <span className="text-blue-600">{move.from}</span><br />
              To: <span className="text-green-600">{move.to}</span><br />
              Time: {formatDate(move.timestamp)}
            </p>
          </li>
        )) : (
          <p className="text-gray-500">No movement data yet.</p>
        )}
      </ul>
    </div>
  );
};

export default ProductTimeline;
