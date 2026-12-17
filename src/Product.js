import React, { useEffect, useMemo, useState } from "react";
import {
  Link,
  Navigate,
  useNavigate,
} from "react-router-dom";
import axios from "axios";

// Safely read cart data from localStorage
const getSavedCart = () => {
  try {
    const savedCart = JSON.parse(
      localStorage.getItem("shoppingCart")
    );

    return Array.isArray(savedCart) ? savedCart : [];
  } catch (error) {
    return [];
  }
};

function Product() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [category, setCategory] = useState([]);

  // Search and filtering
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All");
  const [sortOption, setSortOption] = useState("default");

  // Cart state
  const [cartItems, setCartItems] = useState(getSavedCart);

  // Wishlist state
  const [wishlist, setWishlist] = useState([]);

  // Persist cart whenever it changes
  useEffect(() => {
    localStorage.setItem(
      "shoppingCart",
      JSON.stringify(cartItems)
    );
  }, [cartItems]);

  // Logout
  const handleLogout = () => {
    sessionStorage.removeItem("isLoggedIn");
    navigate("/login", { replace: true });
  };

  // Add product to cart
  const handleAddToCart = (product) => {
    setCartItems((previousCart) => {
      const existingProduct = previousCart.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return previousCart.map((item) =>
          item.id === product.id
            ? {
              ...item,
              quantity: Math.min(
                item.quantity + 1,
                product.stock
              ),
            }
            : item
        );
      }

      return [
        ...previousCart,
        {
          ...product,
          quantity: 1,
        },
      ];
    });
  };

  // Add or remove product from wishlist
  const handleWishlist = (productId) => {
    setWishlist((previousWishlist) => {
      if (previousWishlist.includes(productId)) {
        return previousWishlist.filter(
          (id) => id !== productId
        );
      }

      return [...previousWishlist, productId];
    });
  };

  // Load products from REST API
  useEffect(() => {
    const controller = new AbortController();

    const loadProducts = async () => {
      try {
        setIsLoading(true);
        setError("");

        const res = await axios.get(
          "http://localhost:8080/api/vi/products",
          {
            signal: controller.signal,
          }
        );

        const data = res.data;

        setProducts(Array.isArray(data) ? data : []);
      } catch (error) {
        if (
          error.name !== "CanceledError" &&
          error.code !== "ERR_CANCELED"
        ) {
          setError(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    loadProducts();



const loadCategory = async () => {
      try {
        setIsLoading(true);
        setError("");

        const response = await axios.get(
          "http://localhost:8080/api/v1/category",
          {
            signal: controller.signal,
          }
        );

        const data = response.data;

        setCategory(Array.isArray(data) ? data : []);
      } catch (error) {
        if (
          error.name !== "CanceledError" &&
          error.code !== "ERR_CANCELED"
        ) {
          setError(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    loadCategory();


 




    return () => {
      controller.abort();
    };
  }, []);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchQuery
      .trim()
      .toLowerCase();

    const result = products.filter((product) => {
      const productName =
        typeof product?.name === "string"
          ? product.name
          : "";

      const matchesSearch = productName
        .toLowerCase()
        .includes(normalizedSearch);

      const matchesCategory =
        selectedCategory === "All" ||
        product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });

    if (sortOption === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOption === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortOption === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [
    products,
    searchQuery,
    selectedCategory,
    sortOption,
  ]);

  // Calculate cart summary
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);

  // Check login status
  if (sessionStorage.getItem("isLoggedIn") !== "true") {
    return <Navigate to="/login" replace />;
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      {/* Header */}
      <header className="header">
        <div className="container">
          <nav className="nav" aria-label="Primary">
            <Link className="brand" to="/products">
              <span
                className="brand-badge"
                aria-hidden="true"
              ></span>
              <span>Shop UI</span>
            </Link>

            {/* Search */}
            <div className="search" role="search">
              <input
                type="text"
                placeholder="Search products..."
                aria-label="Search products"
                value={searchQuery}
                onChange={(e) =>
                  setSearchQuery(e.target.value)
                }
              />

              {searchQuery && (
                <button
                  type="button"
                  className="clear-search"
                  onClick={() => setSearchQuery("")}
                >
                  Clear
                </button>
              )}
            </div>

            {/* Navigation actions */}
            <div className="nav-actions">
              <Link className="icon-btn" to="/wishlist">
                ❤️ Wishlist ({wishlist.length})
              </Link>

              <Link
                className="icon-btn"
                to="/cart"
                aria-label={`Shopping cart with ${cartCount} items`}
              >
                🛒 Cart
                <span className="badge">{cartCount}</span>
              </Link>

              <button
                className="icon-btn"
                type="button"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          </nav>
        </div>
      </header>

      <main id="main">
        <div className="container">
          {/* Hero section */}
          <section className="hero hero-modern">
            <div className="hero-content">
              <span className="hero-eyebrow">
                YOUR EVERYDAY SHOPPING DESTINATION
              </span>

              <h1>Find products you'll love.</h1>

              <p>
                Explore quality electronics and everyday
                essentials at great prices.
              </p>

              <div className="hero-highlights">
                <span>✓ Quality products</span>
                <span>✓ Great prices</span>
                <span>✓ Easy shopping</span>
              </div>

              <a
                className="btn btn-primary hero-cta"
                href="#catalog"
              >
                Explore collection →
              </a>
            </div>

            <div className="hero-side">
              <div className="hero-stat">
                <span className="hero-stat-icon">🛍️</span>

                <div>
                  <strong>Quality collection</strong>
                  <small>
                    Products for everyday needs
                  </small>
                </div>
              </div>

              <div className="hero-stat">
                <span className="hero-stat-icon">🚚</span>

                <div>
                  <strong>Easy delivery</strong>
                  <small>
                    Convenient shopping experience
                  </small>
                </div>
              </div>

              <div className="hero-stat">
                <span className="hero-stat-icon">🔒</span>

                <div>
                  <strong>Secure shopping</strong>
                  <small>Shop with confidence</small>
                </div>
              </div>
            </div>
          </section>

          {/* Shopping benefits */}
          <section className="benefits-strip">
            <div className="benefit-item">
              <span>🚚</span>

              <div>
                <strong>Free Delivery</strong>
                <small>On eligible orders</small>
              </div>
            </div>

            <div className="benefit-item">
              <span>↩️</span>

              <div>
                <strong>Easy Returns</strong>
                <small>Simple return process</small>
              </div>
            </div>

            <div className="benefit-item">
              <span>🔒</span>

              <div>
                <strong>Secure Checkout</strong>
                <small>Protected transactions</small>
              </div>
            </div>
          </section>

          {/* Product catalog */}
          <section id="catalog">
            <div className="section-title">
              <h2>Popular Products</h2>

              <span className="small-muted" style={{ color: 'rgb(34, 197, 94)' }}>
                Showing {filteredProducts.length} products
              </span>
            </div>

            {/* Filters */}
            <div className="product-filters">
              <div>
                <label htmlFor="category">
                  Category
                </label>

                <select
                  id="category"
                  value={selectedCategory}
                  onChange={(e) =>
                    setSelectedCategory(e.target.value)
                  }
                >
                  { }
                  <option value="All">
                    All Categories
                  </option>
                  <option value="Electronics">
                    Electronics
                  </option>
                  <option value="Accessories">
                    Accessories
                  </option>
                </select>
              </div>

              <div>
                <label htmlFor="sort">Sort by</label>

                <select
                  id="sort"
                  value={sortOption}
                  onChange={(e) =>
                    setSortOption(e.target.value)
                  }
                >
                  <option value="default">Default</option>
                  <option value="price-low">
                    Price: Low to High
                  </option>
                  <option value="price-high">
                    Price: High to Low
                  </option>
                  <option value="rating">
                    Highest Rated
                  </option>
                </select>
              </div>
            </div>

            {/*/**********************filter ends here /***************/}



            {/* Product listing */}
            {isLoading ? (
              <div className="empty-state">
                <p>Loading products...</p>
              </div>
            ) : error ? (
              <div className="empty-state">
                <h3>Unable to load products</h3>
                <p>{error}</p>
              </div>
            ) : filteredProducts.length > 0 ? (
              <section
                className="grid grid-3"
                aria-label="Product listing"
              >
                {filteredProducts.map((product) => {
                  const isWishlisted = wishlist.includes(
                    product.id
                  );

                  const cartProduct = cartItems.find(
                    (item) => item.id === product.id
                  );

                  const quantityInCart =
                    cartProduct?.quantity || 0;

                  return (
                    <article
                      className="card product-card"
                      key={product.id}
                    >
                      <Link
                        className="product-media"
                        to={`/products/${product.id}`}
                        aria-label={`View ${product.name || "product"
                          }`}
                      >
                        <span className="pill">
                          {product.badge}
                        </span>



                        {/***************************************  the card starts herere or something like that */}
                        <img
                          src={"/images/" + product.image}
                          alt={
                            product.alt ||
                            product.name ||
                            "Product"
                          }
                        />
                      </Link>

                      <div className="product-body">
                        <div className="product-title">
                          <h3>{product.productname}</h3>

                          <span className="price">
                            {formatPrice(product.price)}
                          </span>
                        </div>

                        <div className="meta">
                          <span className="rating">
                            ⭐ {product.rating}
                          </span>

                          {Array.isArray(product.perks) &&
                            product.perks.map((perk) => (
                              <React.Fragment key={perk}>
                                <span className="dot"></span>
                                <span>{perk}</span>
                              </React.Fragment>
                            ))}
                        </div>

                        <p className="stock-info">
                          {product.stock > 0
                            ? `${product.stock} available`
                            : "Out of stock"}
                        </p>

                        <div className="product-actions">
                          <Link
                            className="btn"
                            to={`/products/${product.id}`}
                          >
                            View details
                          </Link>

                          <button
                            className="btn btn-primary"
                            type="button"
                            disabled={
                              quantityInCart >= product.stock
                            }
                            onClick={() =>
                              handleAddToCart(product)
                            }
                          >
                            {quantityInCart > 0
                              ? `Add more (${quantityInCart})`
                              : "Add to cart"}
                          </button>
                        </div>

                        <button
                          className="wishlist-btn"
                          type="button"
                          onClick={() =>
                            handleWishlist(product.id)
                          }
                        >
                          {isWishlisted
                            ? "❤️ Remove from wishlist"
                            : "♡ Add to wishlist"}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </section>
            ) : (
              <div className="empty-state">
                <h3>No products found</h3>

                <p>
                  Try another search term or category.
                </p>

                <button
                  className="btn"
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("All");
                    setSortOption("default");
                  }}
                >
                  Clear filters
                </button>
              </div>
            )}
          </section>
        </div>
      </main>
    </>
  );
}

export default Product;