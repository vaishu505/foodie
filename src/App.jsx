
import { useState, useEffect } from "react";
import {
  ShoppingCart,
  Search,
  Star,
  Plus,
  Minus,
  X,
  Heart,
  Trash2,
  Sun,
  Moon,
} from "lucide-react";

import foods from "./data/foods";
import "./App.css";

function App() {
  // Load saved cart safely
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = JSON.parse(localStorage.getItem("foodie-cart"));
      return Array.isArray(savedCart) ? savedCart : [];
    } catch {
      return [];
    }
  });

  // Load saved favourites safely
  const [favorites, setFavorites] = useState(() => {
    try {
      const savedFavorites = JSON.parse(
        localStorage.getItem("foodie-favorites")
      );
      return Array.isArray(savedFavorites) ? savedFavorites : [];
    } catch {
      return [];
    }
  });

  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [sortOption, setSortOption] = useState("default");
  const [search, setSearch] = useState("");
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);

  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
    payment: "Cash on Delivery",
  });

  const categories = [
    "All",
    "Pizza",
    "Burgers",
    "Biryani",
    "Desserts",
  ];

  // Save cart whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem("foodie-cart", JSON.stringify(cart));
    } catch (error) {
      console.error("Could not save cart:", error);
    }
  }, [cart]);

  // Save favourites whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(
        "foodie-favorites",
        JSON.stringify(favorites)
      );
    } catch (error) {
      console.error("Could not save favourites:", error);
    }
  }, [favorites]);

  // Toggle favourite food
  const toggleFavorite = (id) => {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  // Add food to cart
  const addToCart = (food) => {
    setCart((previous) => {
      const existing = previous.find((item) => item.id === food.id);

      if (existing) {
        return previous.map((item) =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previous, { ...food, quantity: 1 }];
    });
  };

  // Increase quantity
  const increaseQuantity = (id) => {
    setCart((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease quantity
  const decreaseQuantity = (id) => {
    setCart((previous) =>
      previous
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove food from cart
  const removeItem = (id) => {
    setCart((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  // Cart calculations
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const deliveryFee =
    cartTotal >= 499 || cartTotal === 0 ? 0 : 40;

  const grandTotal = cartTotal + deliveryFee;

  // Filter food
  const foodList = Array.isArray(foods) ? foods : [];

  const filteredFoods = foodList.filter((food) => {
    const matchesSearch = food.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      food.category === selectedCategory;

    const matchesFavorites =
      !showFavoritesOnly || favorites.includes(food.id);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesFavorites
    );
  });

  // Sort food
  const sortedFoods = [...filteredFoods].sort((a, b) => {
    if (sortOption === "low-high") {
      return a.price - b.price;
    }

    if (sortOption === "high-low") {
      return b.price - a.price;
    }

    if (sortOption === "rating") {
      return b.rating - a.rating;
    }

    return 0;
  });

  // Fallback if a food image fails
  const handleFoodImageError = (event) => {
    event.currentTarget.onerror = null;
    event.currentTarget.src =
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500";
  };

  // Place order
  const placeOrder = (event) => {
    event.preventDefault();

    if (cart.length === 0) return;

    setCart([]);
    setCartOpen(false);
    setCheckoutOpen(false);
    setOrderPlaced(true);
  };

  return (
    <div className={`app ${isDarkMode ? "dark-mode" : "light-mode"}`}>

      {/* NAVBAR */}
      <nav className="navbar">
        <h2 className="logo">
          Foodie<span>.</span>
        </h2>

        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#menu">Menu</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={() =>
              setIsDarkMode((previous) => !previous)
            }
            aria-label={
              isDarkMode
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
          >
            {isDarkMode ? (
              <Sun size={20} />
            ) : (
              <Moon size={20} />
            )}

            <span>{isDarkMode ? "Light" : "Dark"}</span>
          </button>

          <button
            type="button"
            className="cart-button"
            onClick={() => setCartOpen(true)}
          >
            <ShoppingCart size={20} />
            Cart ({cartCount})
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <p className="tagline">
            DELIVERY AT YOUR DOORSTEP
          </p>

          <h1>
            Delicious food,
            <br />
            delivered <span>fresh.</span>
          </h1>

          <p>
            Discover your favorite meals and order delicious
            food from the best restaurants.
          </p>

          <a href="#menu" className="hero-button">
            Explore Menu →
          </a>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800"
            alt="Delicious pizza"
          />
        </div>
      </section>

      {/* MENU */}
      <section className="menu-section" id="menu">
        <div className="section-heading">
          <div>
            <p className="tagline">OUR MENU</p>
            <h2>Popular dishes</h2>
          </div>

          <div className="search-box">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search food..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />
          </div>
        </div>

        {/* CATEGORIES */}
        <div className="category-list">
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              className={
                selectedCategory === category
                  ? "category-button active"
                  : "category-button"
              }
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* FAVOURITES AND SORTING */}
        <div className="food-controls">
          <button
            type="button"
            className={
              showFavoritesOnly
                ? "favorite-filter active"
                : "favorite-filter"
            }
            onClick={() =>
              setShowFavoritesOnly((previous) => !previous)
            }
          >
            <Heart
              size={17}
              fill={
                showFavoritesOnly ? "currentColor" : "none"
              }
            />

            {showFavoritesOnly
              ? "Show All Dishes"
              : "My Favourites"}
          </button>

          <select
            className="sort-select"
            value={sortOption}
            onChange={(event) =>
              setSortOption(event.target.value)
            }
          >
            <option value="default">Sort Dishes</option>
            <option value="low-high">
              Price: Low to High
            </option>
            <option value="high-low">
              Price: High to Low
            </option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        {/* FOOD CARDS */}
        <div className="food-grid">
          {sortedFoods.map((food) => (
            <div
              className="food-card"
              key={food.id}
              onClick={() => setSelectedRestaurant(food)}
            >
              <div className="food-image-container">
                <img
                  src={food.image}
                  alt={food.name}
                  onError={handleFoodImageError}
                />

                <button
                  type="button"
                  className={
                    favorites.includes(food.id)
                      ? "favorite-button favorited"
                      : "favorite-button"
                  }
                  onClick={(event) => {
                    event.stopPropagation();
                    toggleFavorite(food.id);
                  }}
                  aria-label="Toggle favourite"
                >
                  <Heart
                    size={20}
                    fill={
                      favorites.includes(food.id)
                        ? "#f97316"
                        : "none"
                    }
                  />
                </button>
              </div>

              <div className="food-info">
                <h3>{food.name}</h3>

                <div className="food-rating">
                  <Star
                    size={16}
                    fill="#F59E0B"
                    color="#F59E0B"
                  />
                  <span>{food.rating}</span>
                </div>

                <div className="food-bottom">
                  <h3>₹{food.price}</h3>

                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      addToCart(food);
                    }}
                  >
                    <Plus size={16} />
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {sortedFoods.length === 0 && (
          <p className="no-food">
            No food found. Try another search or category!
          </p>
        )}
      </section>

      {/* FOOD DETAILS */}
      {selectedRestaurant && (
        <div
          className="restaurant-overlay"
          onClick={() => setSelectedRestaurant(null)}
        >
          <div
            className="restaurant-page"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="close-button"
              onClick={() => setSelectedRestaurant(null)}
              aria-label="Close food details"
            >
              <X size={22} />
            </button>

            <img
              src={selectedRestaurant.image}
              alt={selectedRestaurant.name}
              onError={handleFoodImageError}
            />

            <h1>{selectedRestaurant.name}</h1>

            <p>
              Delicious {selectedRestaurant.name} prepared
              fresh with quality ingredients.
            </p>

            <h2>₹{selectedRestaurant.price}</h2>

            <button
              type="button"
              className="restaurant-add-button"
              onClick={() => {
                addToCart(selectedRestaurant);
                setSelectedRestaurant(null);
              }}
            >
              <Plus size={18} />
              Add to Cart
            </button>
          </div>
        </div>
      )}

      {/* CART */}
      {cartOpen && (
        <div
          className="cart-overlay"
          onClick={() => setCartOpen(false)}
        >
          <div
            className="cart-panel"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="cart-header">
              <h2>
                Your Cart <span>({cartCount})</span>
              </h2>

              <button
                type="button"
                className="close-cart"
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
              >
                <X size={22} />
              </button>
            </div>

            <div className="cart-items">
              {cart.length === 0 ? (
                <div className="empty-cart">
                  <ShoppingCart size={55} />
                  <h3>Your cart is empty</h3>
                  <p>Add some delicious food!</p>

                  <button
                    type="button"
                    onClick={() => setCartOpen(false)}
                  >
                    Explore Menu
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <img
                      src={item.image}
                      alt={item.name}
                      onError={handleFoodImageError}
                    />

                    <div className="cart-item-info">
                      <h4>{item.name}</h4>
                      <p>₹{item.price}</p>

                      <div className="quantity-controls">
                        <button
                          type="button"
                          onClick={() =>
                            decreaseQuantity(item.id)
                          }
                          aria-label={`Decrease ${item.name} quantity`}
                        >
                          <Minus size={14} />
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          type="button"
                          onClick={() =>
                            increaseQuantity(item.id)
                          }
                          aria-label={`Increase ${item.name} quantity`}
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="remove-item"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="cart-footer">
                <div className="cart-total">
                  <span>Total Amount</span>
                  <h2>₹{cartTotal}</h2>
                </div>

                <p className="delivery-message">
                  Delivery:{" "}
                  {deliveryFee === 0
                    ? "FREE"
                    : `₹${deliveryFee}`}
                </p>

                <button
                  type="button"
                  className="checkout-button"
                  onClick={() => {
                    setCartOpen(false);
                    setCheckoutOpen(true);
                  }}
                >
                  Proceed to Checkout →
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* CHECKOUT */}
      {checkoutOpen && (
        <div className="checkout-page">
          <button
            type="button"
            className="back-button"
            onClick={() => setCheckoutOpen(false)}
          >
            ← Back to Menu
          </button>

          <div className="checkout-container">
            <div className="checkout-form">
              <p className="tagline">ALMOST THERE!</p>
              <h2>Checkout</h2>

              <form onSubmit={placeOrder}>
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  required
                  value={customer.name}
                  onChange={(event) =>
                    setCustomer({
                      ...customer,
                      name: event.target.value,
                    })
                  }
                />

                <label>Phone Number</label>
                <input
                  type="tel"
                  placeholder="Enter 10-digit phone number"
                  pattern="[0-9]{10}"
                  required
                  value={customer.phone}
                  onChange={(event) =>
                    setCustomer({
                      ...customer,
                      phone: event.target.value,
                    })
                  }
                />

                <label>Delivery Address</label>
                <textarea
                  placeholder="House number, street, city..."
                  required
                  value={customer.address}
                  onChange={(event) =>
                    setCustomer({
                      ...customer,
                      address: event.target.value,
                    })
                  }
                />

                <label>Payment Method</label>
                <select
                  value={customer.payment}
                  onChange={(event) =>
                    setCustomer({
                      ...customer,
                      payment: event.target.value,
                    })
                  }
                >
                  <option>Cash on Delivery</option>
                  <option>UPI (Demo)</option>
                </select>

                <button
                  type="submit"
                  className="checkout-button"
                >
                  Place Order · ₹{grandTotal}
                </button>

                <p className="checkout-note">
                  Secure checkout · Demo payment only
                </p>
              </form>
            </div>

            <div className="checkout-summary">
              <h3>Your Order</h3>

              {cart.map((item) => (
                <div className="summary-item" key={item.id}>
                  <span>
                    {item.name} × {item.quantity}
                  </span>

                  <span>
                    ₹{item.price * item.quantity}
                  </span>
                </div>
              ))}

              <div className="summary-item">
                <span>Subtotal</span>
                <span>₹{cartTotal}</span>
              </div>

              <div className="summary-item">
                <span>Delivery</span>
                <span>
                  {deliveryFee === 0
                    ? "FREE"
                    : `₹${deliveryFee}`}
                </span>
              </div>

              <div className="summary-total">
                <span>Total</span>
                <strong>₹{grandTotal}</strong>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ORDER SUCCESS */}
      {orderPlaced && (
        <div className="success-overlay">
          <div className="success-card">
            <div className="success-icon">✓</div>

            <p className="tagline">ORDER CONFIRMED</p>

            <h2>Thank you, {customer.name}!</h2>

            <p>
              Your delicious food is being prepared.
              We will deliver it to:
            </p>

            <div className="success-address">
              {customer.address}
            </div>

            <p className="success-payment">
              Payment: {customer.payment}
            </p>

            <button
              type="button"
              className="checkout-button"
              onClick={() => {
                setOrderPlaced(false);
                setCustomer({
                  name: "",
                  phone: "",
                  address: "",
                  payment: "Cash on Delivery",
                });
              }}
            >
              Back to Foodie
            </button>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer id="about">
        <h2>
          Foodie<span>.</span>
        </h2>

        <p>Good food. Great mood.</p>
        <p>© 2026 Foodie. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
