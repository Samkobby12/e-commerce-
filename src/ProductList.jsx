import { useEffect, useState} from "react"
import axios from "axios";
import { useCart } from "./CartContext";
import { Link } from "react-router-dom";

function ProductList(){
    const { addToCart, } = useCart() // get function from Cartcontext 
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [categories, setcategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [loading, setLoading] = useState(true);


/* fetch Products & categories */
    useEffect(() => {
        const fetchData = async () => {
            try {
                const productsRes = await  axios.get("https://fakestoreapi.com/products");
                    setProducts(productsRes.data);
                    setFilteredProducts(productsRes.data);
                    
                    const categoriesRes = await  axios.get("https://fakestoreapi.com/products/categories");
                    setcategories(["All", ...categoriesRes.data]);
                } catch (err) {
                    console.error("Error fetching data:", err);
                } finally {
                    setLoading(false);
                }
        };
        fetchData();
    }, []);

    //filter products by search & category
    useEffect(() => {
        let filtered = products;

        if (selectedCategory !== "All") {
            filtered = filtered.filter((p) => p.category === selectedCategory);
        }
        if (searchTerm) {
            filtered = filtered.filter((p) => p.title.toLowerCase().includes(searchTerm.toLowerCase()));
        }

        setFilteredProducts(filtered);
    }, [searchTerm, selectedCategory, products]);
       
    if (loading) {
        return (
            <div className="text-center mt-10 text-gray-600">Loading products...</div>
        );
      }
    

    return (
        <div className="p-6 bg-blue-50 min-h-screen">
            {/* search & Category Filter */}
            <div className="flex flex-col md:flex-row justify-center items-center mb-6 gap-4">
                <input type="text" placeholder="Search products..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full md:max-w-md px-4 py-3 rounded-lg shadow bg-white text-gray-800 border border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-600 placeholder-gray-400"/>
                <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className="w-40 md:max-w-md px-4 py-3 rounded-lg shadow bg-white text-gray-800 border border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-600 placeholder-gray-400">
                    {categories.map((cat) => (
                        <option key={cat} value={cat}>
                            {cat.charAt(0).toUpperCase() + cat.slice(1)}
                        </option>
                    ))}
                </select>
            </div>

            
             {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                {filteredProducts.length > 0 ? (
                filteredProducts.map((p) => (
                <div
                 key={p.id} className="bg-white shadow-lg rounded-2xl p-5 hover:shadow-2xl transition flex flex-col"
                >
                <img className="w-full h-56 object-contain mb-4" src={p.image} alt={p.title} /> 
                <h2 className="font-semibold text-lg text-gray-800 line-clamp-2">{p.title}</h2>
                <p className="text-gray-600 mt-2 mb-3">${p.price.toFixed(2)}</p>
                <div className="flex flex-row gap-3 mt-auto">
                <button
                  onClick={() => addToCart(p)}
                  className="flex-1 bg-gray-800 text-white py-2 rounded-lg shadow hover:bg-gray-700 transition"
                >
                  Add To Cart
                </button>
                <Link
                  to={`/products/${p.id}`}
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg shadow hover:bg-blue-500 transition text-center"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center col-span-full text-gray-700 font-medium">
            No products found.
          </p>
        )}
      </div>
     </div>
    );
}
export default ProductList;