import { useEffect, useState, useContext } from "react";
import { CartContext } from "../Context/CartContext";
import { Search } from "lucide-react";
import logo from "../assets/logo.png";

interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  rating: number;
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const cartContext = useContext(CartContext);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        console.log("📦 DummyJSON API response:", data);
        setProducts(data.products || []);
      })
      .catch((err) => {
        console.error("❌ API fetch error:", err);
      });
  }, []);

  if (!cartContext) {
    return <div className="p-6 text-center">Loading context...</div>;
  }

  const { addToCart } = cartContext;

  const handleAddToCart = (product: Product) => {
    addToCart({
      _id: String(product.id),
      name: product.title,
      price: product.price,
      image: product.thumbnail,
      rating: product.rating,
    });

    // ✅ Play ding sound when adding to cart
    const audio = new Audio("/cart-ding.mp3");
    audio.volume = 0.5;
    audio.play().catch((err) => console.warn("Audio play error:", err));
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <header className="hero-center">
        {/* Logo */}
        <div className="logo">
          <a href="/">
            <img src={logo} alt="Parselwala Logo" />
          </a>
        </div>

        {/* Search Bar */}
        <div className="search-box">
          <input type="text" placeholder="Search products..." />
          <Search className="search-icon" />
        </div>
      </header>

      {/* Product Grid */}
      <section className="py-12 px-6 flex-1">
        <h2 className="text-2xl font-bold mb-6">Products</h2>
        <div className="product-grid">
          {Array.isArray(products) && products.length > 0 ? (
            products.map((p) => (
              <div key={p.id} className="product-card">
                <img src={p.thumbnail} alt={p.title} className="product-image" />
                <h4 className="font-semibold truncate">{p.title}</h4>
                <p className="text-gray-700 mb-2">${p.price}</p>
                {p.rating && (
                  <p className="text-yellow-500 text-sm">⭐ {p.rating}</p>
                )}
                <button
                  onClick={() => handleAddToCart(p)}
                  className="add-btn"
                >
                  Add to Cart
                </button>
              </div>
            ))
          ) : (
            <p className="text-gray-500">No products available</p>
          )}
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer className="bg-gray-900 text-gray-300 py-10 mt-auto">
        <div className="footer-content">
          {/* About */}
          <div className="footer-column">
            <h4 className="text-lg font-semibold">Parselwala</h4>
            <p className="text-sm">
              Your trusted online store for quality products at the best prices.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-column">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <a href="/about" className="hover:text-white">About Us</a>
            <a href="/contact" className="hover:text-white">Contact</a>
            <a href="/help" className="hover:text-white">Help & FAQs</a>
            <a href="/privacy" className="hover:text-white">Privacy Policy</a>
          </div>

          {/* Newsletter */}
          <div className="footer-column">
            <h4 className="text-lg font-semibold">Stay Updated</h4>
            <p className="text-sm">Subscribe to our newsletter</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-3 py-2 rounded-l text-black w-full"
              />
              <button className="px-4 py-2 bg-green-600 rounded-r">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 Parselwala. All rights reserved.</p>
          <p>created by akash pawar</p>
        </div>
      </footer>
    </div>
  );
}
