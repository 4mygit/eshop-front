import React, { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";

import logout from './Auth'

const PRODUCTS = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: "₹2,499",
    badge: "Best Seller",
    image: "/assets/img/product-1.jpg",
    alt: "Wireless headphones on a desk",
    rating: "4.6",
    perks: ["Free delivery", "2-year warranty"],
  },
  {
    id: 2,
    name: "Smart Watch",
    price: "₹3,199",
    badge: "New",
    image: "/assets/img/product-2.jpg",
    alt: "Smart watch close-up",
    rating: "4.3",
    perks: ["Fast shipping", "AMOLED"],
  },
  {
    id: 3,
    name: "Everyday Backpack",
    price: "₹1,699",
    badge: "-20%",
    image: "/assets/img/product-3.jpg",
    alt: "Minimal backpack on chair",
    rating: "4.7",
    perks: ["Water resistant", "20L"],
  },
  {
    id: 4,
    name: "Noise Cancelling Earbuds",
    price: "₹1,999",
    badge: "Trending",
    image: "/assets/img/product-1.jpg",
    alt: "Wireless headphones on a desk",
    rating: "4.4",
    perks: ["Compact case", "Bluetooth 5.3"],
  },
  {
    id: 5,
    name: "Fitness Band Pro",
    price: "₹1,299",
    badge: "Limited",
    image: "/assets/img/product-2.jpg",
    alt: "Smart watch close-up",
    rating: "4.2",
    perks: ["7-day battery", "Sleep tracking"],
  },
  {
    id: 6,
    name: 'Laptop Sleeve 15"',
    price: "₹899",
    badge: "Editor’s pick",
    image: "/assets/img/product-3.jpg",
    alt: "Minimal backpack on chair",
    rating: "4.8",
    perks: ["Soft lining", "Shock proof"],
  },
];

function Product() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [cartCount, setCartCount] = useState(2);

  // Protect the route
  if (sessionStorage.getItem("isLoggedIn") !== "true") {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = () => {
    sessionStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  const handleAddToCart = () => {
    setCartCount((prev) => prev + 1);
  };

  const filteredProducts = PRODUCTS.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="header">
        <div className="container">
          <nav className="nav" aria-label="Primary">
            <Link className="brand" to="/products">
              <span className="brand-badge" aria-hidden="true"></span>
              <span>Shop UI</span>
            </Link>

            <div className="search" role="search" aria-label="Site search">
              <input
                type="text"
                placeholder="Search products, brands…"
                aria-label="Search products"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <span className="hint" aria-hidden="true">
                Ctrl K
              </span>
            </div>

            <div className="nav-actions">
              <Link className="icon-btn" to="/cart" aria-label="Go to cart">
                🛒{" "}
                <span className="badge" aria-label="Items in cart">
                  {cartCount}
                </span>
              </Link>
              <button
                className="icon-btn"
                type="button"
                onClick={logout}
              >
                Logout
              </button>
            </div>
          </nav>
        </div>
      </header>

      <main id="main">
        <div className="container">
          <section className="hero" aria-label="Intro">
            <div>
              <h1>Discover premium essentials</h1>
              <p>
                Modern, responsive UI template for a shopping cart
                project—products, details, cart, checkout, auth pages.
              </p>
            </div>
            <div
              style={{ display: "grid", gap: "10px", justifyItems: "start" }}
            >
              <a className="btn btn-primary" href="#catalog">
                Browse catalog
              </a>
              <Link className="btn" to="/cart">
                View cart
              </Link>
            </div>
          </section>

          <div className="section-title">
            <h2 id="catalog">Popular Products</h2>
            <span className="small-muted">
              Showing {filteredProducts.length} items
            </span>
          </div>

          <section className="grid grid-3" aria-label="Product listing">
            {filteredProducts.map((product) => (
              <article className="card product-card" key={product.id}>
                <Link
                  className="product-media"
                  to={`/products/${product.id}`}
                  aria-label={`Open details for ${product.name}`}
                >
                  <span className="pill">{product.badge}</span>
                  <img src={product.image} alt={product.alt} />
                </Link>
                <div className="product-body">
                  <div className="product-title">
                    <h3>{product.name}</h3>
                    <span className="price">{product.price}</span>
                  </div>
                  <div className="meta">
                    <span className="rating">⭐ {product.rating}</span>
                    {product.perks.map((perk, index) => (
                      <React.Fragment key={index}>
                        <span className="dot"></span>
                        <span>{perk}</span>
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="product-actions">
                    <Link className="btn" to={`/products/${product.id}`}>
                      View
                    </Link>
                    <button
                      className="btn btn-primary"
                      type="button"
                      onClick={handleAddToCart}
                    >
                      Add to cart
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </section>
        </div>
      </main>
    </>
  );
}

export default Product;
