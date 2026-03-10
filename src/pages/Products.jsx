import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import { ShoppingCart, Loader2 } from "lucide-react";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        if (!res.ok) throw new Error("Failed to fetch products");

        const data = await res.json();
        setProducts(data);
      } catch (err) {
        setError("Failed to load products. Please try again later.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <Loader2 className="w-10 h-10 animate-spin text-indigo-600" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center mt-20">
        <p className="text-red-500 text-lg">{error}</p>
      </div>
    );
  }

  return (
    <div className="w-full bg-gray-100 px-8 py-8">

      {/* Page Title */}
      <h1 className="text-4xl text-black font-bold text-center mb-10">
        Our Products
      </h1>

      {/* Product Grid */}
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">

        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 flex flex-col"
          >

            {/* Product Image */}
            <div className="h-52 flex items-center justify-center bg-gray-50 p-4">
              <img
                src={product.image}
                alt={product.title}
                className="h-full object-contain"
              />
            </div>

            {/* Product Info */}
            <div className="p-4 flex flex-col flex-grow">

              <h3 className="font-semibold text-gray-800 line-clamp-2 min-h-[50px]">
                {product.title}
              </h3>

              <p className="text-gray-500 text-sm mt-2 line-clamp-2 min-h-[40px]">
                {product.description}
              </p>

              {/* Price + Button */}
              <div className="mt-auto flex items-center justify-between pt-4">

                <span className="text-lg font-bold text-indigo-600">
                  ${product.price.toFixed(2)}
                </span>

                <button
                  onClick={() => handleAddToCart(product)}
                  className="flex items-center gap-2 bg-indigo-600 text-white px-3 py-2 rounded-lg hover:bg-indigo-700 transition"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Add
                </button>

              </div>

            </div>
          </div>
        ))}

      </div>
    </div>
  );
};

export default Products;