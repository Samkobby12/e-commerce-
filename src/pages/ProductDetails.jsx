import { useParams, Link } from "react-router-dom";
import { useState, useEffect} from "react"
import axios from 'axios';
import { useCart } from "../CartContext";

function ProductDetails() {
    const { id } = useParams();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [loading,setLoading] = useState(true);
    const [error, setError] = useState(null);


  useEffect(() => {                                      //axios fetch
        const fetchProduct = async () => {
          try {
            const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
            setProduct(response.data);
          } catch (err) {
            setError("Failed to fetch product data");
            console.error(err);
          } finally {
            setLoading(false);
          }
        };
        fetchProduct();
      }, [id]); 

    if (loading) return <p>Loading product details...</p>;
    if (error) return <p style={{ color: "red" }}>Error: {error}</p>;
    if (!product) return <p>No product found.</p>;


  return (
    <div className="min-h-screen bg-blue-50  relative flex flex-col">
    
     {/* Full Page Product Details */}
     <div className="flex-1 flex flex-col md:flex-row w-full h-full">
        <div className="md:w-1/2 w-full flex justify-center items-center p-6 bg-blue-100">
          <img src={product.image} alt={product.title} className="w-full max-w-md h-auto object-contain"/>
        </div>

        <div className="md:w-1/2 w-full flex flex-col justify-center p-8 bg-blue-50">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">{product.title}</h1>
          <p className="text-gray-700 mb-6">{product.description}</p>
          <p className="text-3xl font-semibold text-blue-600 mb-8">${product.price}</p>

          <div className="flex gap-4">
            <button onClick={() => addToCart(product)} className="bg-blue-600 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-500 transition">
              Add to Cart
            </button>
            <Link
              to="/"
              className="bg-gray-200 text-gray-800 px-6 py-2 rounded-lg shadow hover:bg-gray-300 transition"
            >
              Back to Products
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;