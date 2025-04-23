export default function ProductCard({ productId }) {
    const [product, setProduct] = useState(null)
  
    useEffect(() => {
      async function fetchProduct() {
        const data = await contract.products(productId)
        setProduct(data)
      }
      fetchProduct()
    }, [productId])
  
    if (!product) return <div>Loading...</div>
  
    return (
      <div className="border rounded-xl p-4 bg-white shadow-md">
        <h3 className="text-xl font-semibold">{product.details.name}</h3>
        <p>Origin: {product.details.origin}</p>
        <p>Quantity: {product.details.quantity} {product.details.unit}</p>
        <p>Status: <span className="text-blue-500">{product.state}</span></p>
      </div>
    )
  }
  